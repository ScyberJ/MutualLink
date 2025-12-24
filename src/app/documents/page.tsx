'use client';

import { FileUploadChat } from '@/components/FileUploadChat';
import Link from 'next/link';
import { useState } from 'react';

export default function DocumentsPage() {
    const [uploadedDocs, setUploadedDocs] = useState([
        { name: 'Tax Certificate 2024.pdf', date: '2024-06-15', status: 'Approved' },
        { name: 'ID Copy.jpg', date: '2023-11-20', status: 'Approved' }
    ]);

    const handleUpload = (fileData: any) => {
        setUploadedDocs(prev => [
            { name: fileData.filename, date: new Date().toISOString().split('T')[0], status: 'Processing' },
            ...prev
        ]);
        alert(`Successfully uploaded ${fileData.filename}`);
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            <header style={{ background: 'var(--card-bg)', borderBottom: '1px solid var(--input-border)', padding: '1rem 0' }}>
                <div className="container">
                    <Link href="/dashboard" style={{ textDecoration: 'none', color: 'var(--foreground)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', opacity: 0.7 }}>
                        <span>&larr;</span> Back to Dashboard
                    </Link>
                </div>
            </header>

            <main className="container" style={{ padding: '2rem 1rem', maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Documents</h1>
                <p style={{ opacity: 0.7, marginBottom: '2rem' }}>Securely upload and manage your financial documents.</p>

                {/* Upload Section */}
                <div className="card" style={{
                    background: 'var(--card-bg)',
                    padding: '3rem',
                    borderRadius: '16px',
                    border: '2px dashed var(--primary)',
                    marginBottom: '3rem',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <div style={{ marginBottom: '1.5rem', transform: 'scale(1.5)' }}>
                        <FileUploadChat onFileUploaded={handleUpload} />
                    </div>
                    <h3 style={{ marginBottom: '0.5rem' }}>Upload New Document</h3>
                    <p style={{ opacity: 0.6, maxWidth: '400px' }}>
                        Drag and drop your files here, or click the icon above. We accept PDF, JPG, and PNG files securely.
                    </p>
                </div>

                {/* Document List */}
                <h3 style={{ marginBottom: '1.5rem' }}>Your Documents</h3>
                <div style={{ background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--input-border)', overflow: 'hidden' }}>
                    {uploadedDocs.map((doc, idx) => (
                        <div key={idx} style={{
                            padding: '1.5rem',
                            borderBottom: idx < uploadedDocs.length - 1 ? '1px solid var(--input-border)' : 'none',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ fontSize: '1.5rem' }}>📄</span>
                                <div>
                                    <div style={{ fontWeight: 600 }}>{doc.name}</div>
                                    <div style={{ fontSize: '0.85rem', opacity: 0.6 }}>Uploaded: {doc.date}</div>
                                </div>
                            </div>
                            <span style={{
                                padding: '0.25rem 0.75rem',
                                borderRadius: '50px',
                                fontSize: '0.8rem',
                                fontWeight: 600,
                                background: doc.status === 'Approved' ? '#dcfce7' : '#fef9c3',
                                color: doc.status === 'Approved' ? '#166534' : '#854d0e'
                            }}>
                                {doc.status}
                            </span>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
