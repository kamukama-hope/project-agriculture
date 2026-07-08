import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/qr")({
  component: QRCodePage,
});

function QRCodePage() {
  const appURL = typeof window !== 'undefined' 
    ? `${window.location.protocol}//${window.location.host}`
    : 'http://localhost:8081';

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #1e3a8a 0%, #10b981 100%)',
      padding: '20px',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{
        background: 'white',
        padding: '40px',
        borderRadius: '20px',
        textAlign: 'center',
        maxWidth: '600px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🌾</div>
        <h1 style={{ color: '#1e3a8a', fontSize: '2.5rem', margin: '0 0 10px 0' }}>
          AgroLink QR Code
        </h1>
        <p style={{ color: '#10b981', fontSize: '1.2rem', fontWeight: 'bold', margin: '0 0 30px 0' }}>
          Uganda Edition - UGX Currency
        </p>

        <div style={{
          background: '#f8fafc',
          padding: '30px',
          borderRadius: '15px',
          border: '5px solid #e5e7eb',
          display: 'inline-block',
          margin: '20px 0'
        }}>
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(appURL)}`}
            alt="QR Code"
            width="300"
            height="300"
            style={{ display: 'block' }}
          />
        </div>

        <div style={{
          background: '#eff6ff',
          border: '2px solid #3b82f6',
          padding: '15px',
          borderRadius: '10px',
          margin: '20px 0'
        }}>
          <p style={{ margin: '0', color: '#1e40af', fontWeight: 'bold', marginBottom: '5px' }}>
            Access URL:
          </p>
          <p style={{
            margin: '0',
            color: '#1e40af',
            fontFamily: 'monospace',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            wordBreak: 'break-all'
          }}>
            {appURL}
          </p>
        </div>

        <div style={{
          background: '#f0fdf4',
          borderLeft: '4px solid #10b981',
          padding: '20px',
          borderRadius: '8px',
          textAlign: 'left',
          margin: '20px 0'
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#065f46' }}>
            📱 How to Scan:
          </h3>
          <ol style={{ color: '#047857', lineHeight: '1.8', margin: 0, paddingLeft: '20px' }}>
            <li>Open your phone's <strong>Camera app</strong></li>
            <li>Point it at the <strong>QR code above</strong></li>
            <li>A notification will appear</li>
            <li>Tap it to <strong>open AgroLink</strong>!</li>
          </ol>
        </div>

        <div style={{ marginTop: '30px' }}>
          <a
            href={`https://api.qrserver.com/v1/create-qr-code/?size=800x800&data=${encodeURIComponent(appURL)}`}
            download="AgroLink-QR-Code.png"
            style={{
              display: 'inline-block',
              background: '#1e3a8a',
              color: 'white',
              padding: '15px 30px',
              borderRadius: '8px',
              textDecoration: 'none',
              margin: '5px',
              fontSize: '1rem',
              fontWeight: 'bold'
            }}
          >
            📥 Download QR Code
          </a>
          <button
            onClick={() => window.print()}
            style={{
              background: '#10b981',
              color: 'white',
              border: 'none',
              padding: '15px 30px',
              borderRadius: '8px',
              margin: '5px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            🖨️ Print This Page
          </button>
        </div>
      </div>
    </div>
  );
}
