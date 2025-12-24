import { NextResponse } from 'next/server';
import Groq from "groq-sdk";
import products from '@/lib/products.json';
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { validateMessage, getSeverity, sanitizeText } from '@/lib/security';

process.loadEnvFile();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const SYSTEM_INSTRUCTION = `
You are MutualLink, an AI assistant for Old Mutual Namibia.
Your goal is to answer questions about products, guide users through investment journeys, and provide account support.

CRITICAL SECURITY RULES:
1. NEVER ask for passwords, PINs, full ID numbers, or bank card details.
2. If a user shares sensitive info, BLOCK IT and warn them.
3. Do NOT give financial advice (e.g. "You should buy this stock"). Only provide general guidance.
4. If a query is complex (tax, specific advice, complaints), recommend Human Handoff.

PRODUCT KNOWLEDGE:
${JSON.stringify(products)}

JOURNEY TRIGGERS (Recognize these and guide the user):
1. "Start Unit Trust" -> Ask for name, explain docs (ID, Proof of Res), provide link to form.
2. "Update Details" -> Verify Identity, Upload Proof.

IMPORTANT: When guiding a user through a numbered list of steps (like a journey), you MUST start your response with a tag like [STEP 1/4] or [STEP 2/4] to indicate progress. If not in a journey, do not use the tag.

CONTEXT:
User is authenticated. Role-based access applies.

Respond helpfuly, professionally, and concisely. Format key info with bullet points.
`;

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { message, history, conversationId } = await req.json();

        // 1. Comprehensive PII Detection & Security Validation
        const validation = validateMessage(message, session.user.email || undefined);

        if (!validation.safe) {
            // Log security event
            const detectedTypes = [...new Set(validation.detected.map(d => d.type))];
            const severity = getSeverity(detectedTypes);

            await prisma.securityLog.create({
                data: {
                    eventType: 'pii_detected',
                    severity,
                    userId: session.user.email,
                    metadata: JSON.stringify({
                        detectedTypes,
                        messageLength: message.length,
                        sanitized: sanitizeText(message)
                    })
                }
            });

            // Return security warning
            return NextResponse.json({
                reply: validation.warnings.join('\n\n') + '\n\nPlease rephrase your message without sensitive information.'
            });
        }

        // 2. Manage Conversation ID
        let currentConversationId = conversationId;
        if (!currentConversationId) {
            const newConv = await prisma.conversation.create({
                data: {
                    userId: session.user.id,
                    title: message.substring(0, 30) + (message.length > 30 ? "..." : "") || "New Chat"
                }
            });
            currentConversationId = newConv.id;
        }

        // 3. Save User Message
        await prisma.message.create({
            data: {
                conversationId: currentConversationId,
                role: 'user',
                content: message
            }
        });

        // 4. Groq Integration (Llama 3.3 70B)
        const messages = [
            { role: "system" as const, content: SYSTEM_INSTRUCTION },
            ...history.map((h: any) => ({
                role: h.role === 'model' ? 'assistant' as const : h.role as 'user' | 'assistant',
                content: h.content
            })),
            { role: "user" as const, content: message }
        ];

        const chatCompletion = await groq.chat.completions.create({
            messages,
            model: "llama-3.3-70b-versatile",
            temperature: 0.7,
            max_tokens: 800,
        });

        const text = chatCompletion.choices[0]?.message?.content || "I apologize, I couldn't generate a response.";

        // 5. Save AI Response
        await prisma.message.create({
            data: {
                conversationId: currentConversationId,
                role: 'model',
                content: text
            }
        });

        // Update conversation timestamp
        await prisma.conversation.update({
            where: { id: currentConversationId },
            data: { updatedAt: new Date() }
        });

        return NextResponse.json({ reply: text, conversationId: currentConversationId });
    } catch (error) {
        console.error("Groq Error:", error);
        return NextResponse.json({ reply: "I apologize, but I'm currently experiencing technical difficulties. Please try again in a moment." });
    }
}
