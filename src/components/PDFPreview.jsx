import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { usePDF } from '../hooks/usePDF';

export default function PDFPreview({ document, settings, type, onClose }) {
  const { preview } = usePDF();
  const iframeRef = useRef(null);

  useEffect(() => {
    try {
      const previewElement = preview(document, settings, type);
      const htmlContent = previewElement.innerHTML;

      if (iframeRef.current) {
        const iframeDoc = iframeRef.current.contentDocument || iframeRef.current.contentWindow.document;
        iframeDoc.open();
        iframeDoc.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${document.number}</title>
            <style>
              * { margin: 0; padding: 0; box-sizing: border-box; }
              html { overflow: hidden; }
              body { font-family: Arial, sans-serif; background: white; overflow: hidden; }
            </style>
          </head>
          <body>
            ${htmlContent}
          </body>
          </html>
        `);
        iframeDoc.close();
      }
    } catch (err) {
      console.error('Preview error:', err);
    }
  }, [document, settings, type, preview]);

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
      <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', width: '55vw', maxWidth: '650px', height: '98vh', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 30px', borderBottom: '1px solid #e5e7eb', backgroundColor: '#ffffff', flexShrink: 0 }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', margin: 0 }}>
            {type === 'quotation' ? 'Invoice Proforma' : 'Invoice'} Preview
          </h2>
          <button
            onClick={onClose}
            style={{ padding: '4px 8px', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '28px', color: '#9ca3af', lineHeight: '1' }}
          >
            ✕
          </button>
        </div>

        {/* iFrame Content */}
        <div style={{ flex: 1, background: '#ffffff', overflow: 'auto', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', padding: '15px 30px' }}>
          <div style={{ width: '100%', background: 'white' }}>
            <iframe
              ref={iframeRef}
              style={{
                width: '100%',
                minHeight: '1200px',
                border: 'none',
                background: 'white',
                display: 'block',
                overflow: 'hidden',
              }}
              title="PDF Preview"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
