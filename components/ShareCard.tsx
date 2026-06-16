'use client';

import { useRef } from 'react';
import html2canvas from 'html2canvas';
import { Download } from 'lucide-react';

interface ShareCardProps {
  realityText: string;
  linkedinText: string;
}

export default function ShareCard({ realityText, linkedinText }: ShareCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!cardRef.current) return;

    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#F3F2EF',
        scale: 2,
      });
      const link = document.createElement('a');
      link.download = 'linkedlingo-translation.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch {
      console.error('Failed to generate image');
    }
  };

  return (
    <div>
      <div
        ref={cardRef}
        className="pointer-events-none fixed -left-[9999px] top-0"
        style={{ width: 800, padding: 24, backgroundColor: '#F3F2EF', fontFamily: 'Inter, sans-serif' }}
      >
        <div style={{ display: 'flex', gap: 16 }}>
          <div style={{ flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: 20, border: '2px solid #057642' }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#057642', marginBottom: 8, textTransform: 'uppercase' }}>
              Reality
            </p>
            <p style={{ fontSize: 14, color: '#191919', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
              {realityText}
            </p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: 20, border: '2px solid #0077B5' }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#0077B5', marginBottom: 8, textTransform: 'uppercase' }}>
              LinkedIn
            </p>
            <p style={{ fontSize: 14, color: '#191919', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
              {linkedinText}
            </p>
          </div>
        </div>
        <p style={{ textAlign: 'center', marginTop: 16, fontSize: 12, color: '#666', fontWeight: 600 }}>
          LinkedLingo — Google Translate for Corporate BS
        </p>
      </div>

      <button
        onClick={handleDownload}
        className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-gray-50"
      >
        <Download className="h-4 w-4" />
        Share as Image
      </button>
    </div>
  );
}
