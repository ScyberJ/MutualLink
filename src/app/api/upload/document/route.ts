import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = [
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const formData = await req.formData();
        const file = formData.get('file') as File;
        const context = formData.get('context') as string;

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 });
        }

        // Validate file type
        if (!ALLOWED_TYPES.includes(file.type)) {
            return NextResponse.json(
                {
                    error: 'Invalid file type. Allowed: PDF, images (JPEG, PNG, GIF, WebP), Word documents.'
                },
                { status: 400 }
            );
        }

        // Validate file size
        if (file.size > MAX_FILE_SIZE) {
            return NextResponse.json(
                { error: 'File too large. Maximum size is 10MB.' },
                { status: 400 }
            );
        }

        // Generate unique filename
        const ext = path.extname(file.name);
        const filename = `${crypto.randomBytes(16).toString('hex')}${ext}`;
        const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'documents');
        const filepath = path.join(uploadDir, filename);

        // Ensure upload directory exists
        await mkdir(uploadDir, { recursive: true });

        // Convert file to buffer and save
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        await writeFile(filepath, buffer);

        // Extract text from PDF if applicable (simplified - no pdf-parse for now)
        let extractedText = null;
        if (file.type === 'application/pdf') {
            try {
                // PDF text extraction removed to avoid build issues
                // Can be re-implemented with a compatible library later
                extractedText = '[PDF uploaded - text extraction temporarily disabled]';
            } catch (error) {
                console.error('PDF text extraction failed:', error);
            }
        }

        const fileUrl = `/uploads/documents/${filename}`;

        return NextResponse.json({
            url: fileUrl,
            filename: file.name,
            type: file.type,
            size: file.size,
            extractedText,
            context,
            message: 'Document uploaded successfully',
        });
    } catch (error) {
        console.error('Upload error:', error);
        return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
    }
}
