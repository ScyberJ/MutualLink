'use client';
import { useState, useRef, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { ThemeToggle } from '@/components/ThemeToggle';
import { OnboardingDialog, useOnboarding } from '@/components/OnboardingDialog';
import { HandoffRequestModal } from '@/components/HandoffRequestModal';
import { FileUploadChat } from '@/components/FileUploadChat';

function ChatContent() {
    const searchParams = useSearchParams();
    const intent = searchParams.get('intent');
    const [messages, setMessages] = useState<{ role: 'user' | 'model', content: string }[]>([
        { role: 'model', content: "Hello! I'm your Old Mutual virtual assistant. How can I help you today?" }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState<{ current: number, total: number } | null>(null);
    const [conversationId, setConversationId] = useState<string | null>(null);
    const [conversations, setConversations] = useState<any[]>([]);
    const [uploadedFiles, setUploadedFiles] = useState<Array<{
        url: string;
        filename: string;
        type: string;
        extractedText?: string;
    }>>([]);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);
    const hasTriggered = useRef(false);
    const { showOnboarding, dismissOnboarding } = useOnboarding();
    const [showHandoffModal, setShowHandoffModal] = useState(false);

    // Load History list on mount
    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {
            const res = await fetch('/api/chat/history');
            const data = await res.json();
            if (data.conversations) {
                setConversations(data.conversations);
            }
        } catch (e) {
            console.error(e);
        }
    };

    // Auto-send intent
    useEffect(() => {
        if (intent && !hasTriggered.current) {
            hasTriggered.current = true;
            let msg = "";
            if (intent === 'start_investment') msg = "I want to start a unit trust";
            if (intent === 'update_details') msg = "I want to update my details";

            if (msg) {
                handleAutoSend(msg);
            }
        }
    }, [intent]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleAutoSend = async (msg: string) => {
        setMessages(prev => [...prev, { role: 'user', content: msg }]);
        setLoading(true);
        await processMessage(msg, [...messages, { role: 'user', content: msg }]);
    };

    const sendMessage = async () => {
        if ((!input.trim() && uploadedFiles.length === 0) || loading) return;

        let messageWithContext = input;
        if (uploadedFiles.length > 0) {
            const fileDescriptions = uploadedFiles.map(f =>
                `[Attached: ${f.filename}${f.extractedText ? '\nExtracted text: ' + f.extractedText.substring(0, 500) + '...' : ''}]`
            ).join('\n');
            messageWithContext = `${input}\n\n${fileDescriptions}`;
        }

        const userMsg = messageWithContext || '[File attached]';
        setInput('');
        setUploadedFiles([]);
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setLoading(true);
        await processMessage(userMsg, [...messages, { role: 'user', content: userMsg }]);
    };

    const processMessage = async (msg: string, history: any[]) => {
        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: msg,
                    history: history,
                    conversationId: conversationId
                })
            });
            const data = await res.json();

            let reply = data.reply;
            if (data.conversationId) {
                setConversationId(data.conversationId);
                if (!conversationId) loadHistory();
            }

            const progressMatch = reply.match(/\[STEP (\d+)\/(\d+)\]/i);
            if (progressMatch) {
                setProgress({
                    current: parseInt(progressMatch[1]),
                    total: parseInt(progressMatch[2])
                });
                reply = reply.replace(progressMatch[0], '').trim();
            }

            setMessages(prev => [...prev, { role: 'model', content: reply }]);
        } catch (e) {
            setMessages(prev => [...prev, { role: 'model', content: "Sorry, I'm having trouble connecting right now." }]);
        } finally {
            setLoading(false);
        }
    };

    const loadConversation = async (id: string) => {
        try {
            setLoading(true);
            const res = await fetch(`/api/chat/conversation/${id}`);
            const data = await res.json();
            if (data.conversation) {
                setConversationId(data.conversation.id);
                setMessages(data.conversation.messages.map((m: any) => ({
                    role: m.role,
                    content: m.content
                })));
                setProgress(null);
                setSidebarOpen(false); // Close sidebar on mobile after selecting
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const deleteConversation = async (id: string, e: any) => {
        e.stopPropagation();
        if (!confirm('Are you sure you want to delete this chat?')) return;
        try {
            await fetch(`/api/chat/conversation/${id}`, { method: 'DELETE' });
            setConversations(prev => prev.filter(c => c.id !== id));
            if (conversationId === id) {
                startNewChat();
            }
        } catch (e) {
            console.error(e);
        }
    };

    const startNewChat = () => {
        setConversationId(null);
        setMessages([{ role: 'model', content: "Hello! I'm your Old Mutual virtual assistant. How can I help you today?" }]);
        setProgress(null);
        setSidebarOpen(false);
    };

    const handleQuickAction = async (actionId: string) => {
        const actionMessages: Record<string, string> = {
            start_unit_trust: "I want to start a Unit Trust investment",
            update_details: "I want to update my personal details",
            learn_products: "Tell me about Old Mutual products and investment options",
            check_performance: "Show me my investment performance",
            get_help: "I need general help with my account"
        };

        const msg = actionMessages[actionId];
        if (msg) {
            setMessages(prev => [...prev, { role: 'user', content: msg }]);
            setLoading(true);
            await processMessage(msg, [...messages, { role: 'user', content: msg }]);
        }
    };

    const handleHandoffSubmit = async (data: { topic: string; contactMethod: string; message: string }) => {
        try {
            const res = await fetch('/api/handoff', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                setMessages(prev => [...prev, {
                    role: 'model',
                    content: `✅ Your request has been submitted! Our team will contact you via ${data.contactMethod} within 24 hours regarding: "${data.topic}". Reference ID: ${Date.now().toString().slice(-6)}`
                }]);
            }
        } catch (e) {
            console.error('Handoff submission error:', e);
        }
    };

    return (
        <>
            {showOnboarding && (
                <OnboardingDialog onClose={dismissOnboarding} onQuickAction={handleQuickAction} />
            )}
            {showHandoffModal && (
                <HandoffRequestModal onClose={() => setShowHandoffModal(false)} onSubmit={handleHandoffSubmit} />
            )}
            <div style={{ height: '100vh', display: 'flex', background: 'var(--background)', position: 'relative', overflow: 'hidden' }}>
                {/* Mobile Sidebar Overlay */}
                {sidebarOpen && (
                    <div
                        onClick={() => setSidebarOpen(false)}
                        style={{
                            position: 'fixed',
                            inset: 0,
                            background: 'rgba(0,0,0,0.5)',
                            zIndex: 40,
                            display: 'none'
                        }}
                        className="mobile-overlay"
                    />
                )}

                {/* Sidebar */}
                <div
                    style={{
                        width: '260px',
                        background: 'var(--card-bg)',
                        color: 'var(--foreground)',
                        display: 'flex',
                        flexDirection: 'column',
                        borderRight: '1px solid var(--input-border)',
                        position: 'fixed',
                        height: '100vh',
                        left: 0,
                        top: 0,
                        zIndex: 50,
                        transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
                        transition: 'transform 0.3s ease'
                    }}
                    className="chat-sidebar"
                >
                    <div style={{ padding: '1rem', borderBottom: '1px solid var(--input-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Image src="/logo.png" alt="Logo" width={32} height={32} />
                            <span style={{ fontWeight: 700, color: 'var(--primary)' }}>MutualLink</span>
                        </div>
                        <button
                            onClick={() => setSidebarOpen(false)}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--foreground)',
                                fontSize: '1.5rem',
                                cursor: 'pointer',
                                padding: '0.25rem',
                                display: 'none'
                            }}
                            className="mobile-close-btn"
                        >
                            ×
                        </button>
                    </div>
                    <div style={{ padding: '1rem' }}>
                        <Link href="/dashboard" className="btn" style={{ width: '100%', marginBottom: '1rem', background: 'var(--background)', color: 'var(--foreground)', textAlign: 'center', display: 'block', textDecoration: 'none', border: '1px solid var(--input-border)' }}>&larr; Dashboard</Link>
                        <button onClick={startNewChat} className="btn btn-primary" style={{ width: '100%' }}>+ New Chat</button>
                    </div>
                    <div style={{ flex: 1, overflowY: 'auto', padding: '0 0.5rem' }}>
                        {conversations.map(c => (
                            <div key={c.id}
                                onClick={() => loadConversation(c.id)}
                                style={{
                                    padding: '0.75rem',
                                    margin: '0.25rem 0',
                                    borderRadius: '6px',
                                    background: conversationId === c.id ? 'var(--background)' : 'transparent',
                                    cursor: 'pointer',
                                    fontSize: '0.9rem',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    position: 'relative',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    color: 'var(--foreground)'
                                }}
                                className="hover-bg-slate"
                            >
                                <span>{c.title}</span>
                                <button
                                    onClick={(e) => deleteConversation(c.id, e)}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        padding: '0.25rem 0.5rem',
                                        fontSize: '1rem',
                                        opacity: 0.6,
                                        color: 'var(--foreground)',
                                        transition: 'all 0.2s',
                                        borderRadius: '4px'
                                    }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.opacity = '1';
                                        e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                                        e.currentTarget.style.color = '#ef4444';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.opacity = '0.6';
                                        e.currentTarget.style.background = 'none';
                                        e.currentTarget.style.color = 'var(--foreground)';
                                    }}
                                    title="Delete conversation"
                                >
                                    🗑️
                                </button>
                            </div>
                        ))}
                    </div>
                    <div style={{ padding: '1rem', borderTop: '1px solid var(--input-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>Theme</span>
                        <ThemeToggle />
                    </div>
                </div>

                {/* Main Chat Area */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--background)', marginLeft: 0 }} className="chat-main">
                    <header style={{ background: 'var(--card-bg)', padding: '1rem', borderBottom: '1px solid var(--input-border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: progress ? '0.5rem' : 0, gap: '0.5rem', flexWrap: 'wrap' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <button
                                    onClick={() => setSidebarOpen(true)}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: 'var(--foreground)',
                                        fontSize: '1.5rem',
                                        cursor: 'pointer',
                                        padding: '0.25rem',
                                        display: 'none'
                                    }}
                                    className="mobile-menu-btn"
                                >
                                    ☰
                                </button>
                                <h3 style={{ margin: 0, color: 'var(--primary)' }}>MutualLink AI</h3>
                            </div>
                            <button
                                onClick={() => setShowHandoffModal(true)}
                                className="btn btn-secondary"
                                style={{
                                    padding: '0.4rem 0.8rem',
                                    fontSize: '0.85rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                <span>💬</span>
                                <span className="help-text">Request Help</span>
                            </button>
                        </div>
                        {progress && (
                            <div style={{ width: '100%', maxWidth: '600px', margin: '0.5rem auto 0' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.2rem', color: 'var(--foreground)', opacity: 0.7 }}>
                                    <span>Journey Progress</span>
                                    <span>Step {progress.current} of {progress.total}</span>
                                </div>
                                <div style={{ height: '6px', background: 'var(--input-border)', borderRadius: '3px', overflow: 'hidden' }}>
                                    <div style={{
                                        height: '100%',
                                        background: 'var(--primary)',
                                        width: `${(progress.current / progress.total) * 100}%`,
                                        transition: 'width 0.3s ease'
                                    }}></div>
                                </div>
                            </div>
                        )}
                    </header>

                    <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 0.5rem' }}>
                        <div className="container" style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: '1rem', margin: '0 auto', padding: '0 0.5rem' }}>
                            {messages.map((m, i) => (
                                <div key={i} style={{
                                    alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                                    background: m.role === 'user' ? 'var(--primary)' : 'var(--card-bg)',
                                    color: m.role === 'user' ? 'white' : 'var(--foreground)',
                                    padding: '1rem',
                                    borderRadius: '12px',
                                    maxWidth: 'min(80%, 500px)',
                                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                                    borderBottomRightRadius: m.role === 'user' ? 2 : 12,
                                    borderBottomLeftRadius: m.role === 'model' ? 2 : 12,
                                    whiteSpace: 'pre-wrap',
                                    border: '1px solid var(--input-border)',
                                    wordBreak: 'break-word'
                                }}>
                                    {m.content}
                                </div>
                            ))}
                            {loading && <div style={{ alignSelf: 'flex-start', background: 'var(--card-bg)', padding: '1rem', borderRadius: '12px', color: 'var(--foreground)', opacity: 0.7, fontStyle: 'italic', border: '1px solid var(--input-border)' }}>Thinking...</div>}
                            <div ref={bottomRef}></div>
                        </div>
                    </div>

                    <div style={{ background: 'var(--card-bg)', padding: '0.75rem', borderTop: '1px solid var(--input-border)' }}>
                        <div className="container" style={{ maxWidth: '800px', margin: '0 auto', padding: '0 0.5rem' }}>
                            {/* File Upload Preview */}
                            {uploadedFiles.length > 0 && (
                                <div style={{ marginBottom: '0.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {uploadedFiles.map((file, idx) => (
                                        <div key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 0.75rem', background: 'var(--primary)', color: 'white', borderRadius: '20px', fontSize: '0.85rem' }}>
                                            <span>📎 {file.filename}</span>
                                            <button
                                                onClick={() => setUploadedFiles(prev => prev.filter((_, i) => i !== idx))}
                                                style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: 0, fontSize: '1.2rem', lineHeight: 1 }}
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div style={{ position: 'relative', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                <FileUploadChat
                                    onFileUploaded={(fileData) => setUploadedFiles(prev => [...prev, fileData])}
                                />
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="Type your message..."
                                    value={input}
                                    onChange={e => setInput(e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                                    style={{ marginBottom: 0, paddingRight: '4rem', flex: 1, fontSize: '1rem' }}
                                />
                                <button
                                    onClick={sendMessage}
                                    disabled={loading || (!input.trim() && uploadedFiles.length === 0)}
                                    style={{
                                        position: 'absolute',
                                        right: '0.5rem',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        background: 'none',
                                        border: 'none',
                                        color: loading ? 'var(--foreground)' : 'var(--primary)',
                                        opacity: loading ? 0.5 : 1,
                                        cursor: loading ? 'not-allowed' : 'pointer',
                                        fontWeight: 600,
                                        fontSize: '0.9rem'
                                    }}>
                                    SEND
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx global>{`
                @media (max-width: 768px) {
                    .chat-sidebar {
                        position: fixed !important;
                        transform: ${sidebarOpen ? 'translateX(0)' : 'translateX(-100%)'} !important;
                    }
                    
                    .chat-main {
                        margin-left: 0 !important;
                    }
                    
                    .mobile-overlay {
                        display: block !important;
                    }
                    
                    .mobile-menu-btn,
                    .mobile-close-btn {
                        display: block !important;
                    }
                    
                    .help-text {
                        display: none;
                    }
                }
                
                @media (min-width: 769px) {
                    .chat-sidebar {
                        position: static !important;
                        transform: translateX(0) !important;
                    }
                    
                    .chat-main {
                        margin-left: 260px !important;
                    }
                }
            `}</style>
        </>
    );
}

export default function ChatPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ChatContent />
        </Suspense>
    );
}
