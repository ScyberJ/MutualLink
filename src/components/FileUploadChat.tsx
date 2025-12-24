'use client';
import { useState, useRef } from 'react';

interface FileUploadChatProps {
    onFileUploaded: (fileData: { url: string; filename: string; type: string; extractedText?: string }) => void;
}

export function FileUploadChat({ onFileUploaded }: FileUploadChatProps) {
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('file', file);

            const res = await fetch('/api/upload/document', {
                method: 'POST',
                body: formData,
            });

            if (!res.ok) {
                const error = await res.json();
                throw new Error(error.error || 'Upload failed');
            }

            const data = await res.json();
            onFileUploaded({
                url: data.url,
                filename: file.name,
                type: file.type,
                extractedText: data.extractedText
            });

            // Reset input
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        } catch (error: any) {
            alert(error.message || 'Failed to upload file');
        } finally {
            setUploading(false);
        }
    };

    return (
        <>
            <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif,.webp"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
                disabled={uploading}
            />
            <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                style={{
                    background: 'none',
                    border: 'none',
                    padding: '0.5rem',
                    cursor: uploading ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--foreground)',
                    opacity: uploading ? 0.5 : 0.7,
                    transition: 'all 0.2s',
                    fontSize: '1.25rem',
                    borderRadius: '4px'
                }}
                onMouseOver={(e) => {
                    if (!uploading) {
                        e.currentTarget.style.opacity = '1';
                        e.currentTarget.style.background = 'var(--background)';
                    }
                }}
                onMouseOut={(e) => {
                    e.currentTarget.style.opacity = uploading ? '0.5' : '0.7';
                    e.currentTarget.style.background = 'none';
                }}
                title="Attach file (PDF, Images, Word docs)"
            >
                {uploading ? '⏳' : '📎'}
            </button>
        </>
    );
}
