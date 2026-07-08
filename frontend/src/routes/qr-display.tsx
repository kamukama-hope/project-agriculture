import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/qr-display')({
  component: QRDisplay,
})

function QRDisplay() {
  const currentUrl = window.location.origin
  const networkUrls = [
    'http://localhost:5173',
    'http://192.168.10.1:5173',
    'http://172.20.10.2:5173',
  ]

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1e3a8a, #10b981)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        background: 'white',
        padding: '50px',
        borderRadius: '30px',
        boxShadow: '0 30px 80px rgba(0,0,0,0.4)',
        textAlign: 'center',
        maxWidth: '700px'
      }}>
        <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🌾</div>
        <h1 style={{ color: '#1e3a8a', fontSize: '2.5rem', marginBottom: '10px' }}>
          AgroLink
        </h1>
        <p style={{ color: '#10b981', fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '30px' }}>
          Scan to Access on Mobile
        </p>
        <div style={{
          background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
          color: 'white',
          padding: '10px 25px',
          borderRadius: '50px',
          fontWeight: 'bold',
          display: 'inline-block',
          marginBottom: '30px'
        }}>
          🇺🇬 Uganda Edition • UGX Currency
        </div>

        <div style={{
          background: 'white',
          padding: '30px',
          border: '8px solid #e5e7eb',
          borderRadius: '25px',
          display: 'inline-block',
          margin: '30px 0',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
        }}>
          <img 
            src={`https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(currentUrl)}&margin=10&color=1e3a8a`}
            alt="QR Code for AgroLink"
            style={{ display: 'block', width: '400px', height: '400px' }}
          />
        </div>

        <div style={{
          background: '#eff6ff',
          border: '3px dashed #3b82f6',
          padding: '20px',
          borderRadius: '15px',
          margin: '30px 0'
        }}>
          <div style={{ color: '#1e40af', fontWeight: 'bold', marginBottom: '10px' }}>
            📱 Scan this QR code to access:
          </div>
          <div style={{
            color: '#1e40af',
            fontFamily: 'Courier New, monospace',
            fontSize: '1.5rem',
            fontWeight: 'bold'
          }}>
            {currentUrl}
          </div>
        </div>

        <div style={{
          background: '#f0fdf4',
          borderLeft: '6px solid #10b981',
          padding: '25px',
          borderRadius: '10px',
          textAlign: 'left',
          margin: '30px 0'
        }}>
          <h2 style={{ color: '#065f46', margin: '0 0 20px 0', fontSize: '1.3rem' }}>
            📱 How to Scan & Open
          </h2>
          <ol style={{ color: '#047857', lineHeight: '2', fontSize: '1.1rem' }}>
            <li><strong style={{ color: '#065f46' }}>Make sure your phone is on the same WiFi network</strong></li>
            <li><strong style={{ color: '#065f46' }}>Open Camera app</strong> on your phone</li>
            <li><strong style={{ color: '#065f46' }}>Point at the QR code</strong> above</li>
            <li>A <strong style={{ color: '#065f46' }}>notification will appear</strong></li>
            <li><strong style={{ color: '#065f46' }}>Tap it</strong> to open AgroLink!</li>
          </ol>
        </div>

        <div style={{
          background: '#fef3c7',
          border: '2px solid #f59e0b',
          padding: '20px',
          borderRadius: '10px',
          margin: '30px 0',
          textAlign: 'left'
        }}>
          <h3 style={{ color: '#92400e', margin: '0 0 15px 0' }}>
            🌐 Alternative Network URLs
          </h3>
          <div style={{ color: '#78350f', fontSize: '0.95rem', lineHeight: '1.8' }}>
            {networkUrls.map(url => (
              <div key={url} style={{ fontFamily: 'Courier New, monospace', margin: '8px 0' }}>
                • {url}
              </div>
            ))}
            <p style={{ marginTop: '15px', fontStyle: 'italic' }}>
              Try typing any of these URLs directly in your phone browser if QR scanning doesn't work.
            </p>
          </div>
        </div>

        <div style={{ marginTop: '30px' }}>
          <button
            onClick={() => window.print()}
            style={{
              background: '#10b981',
              color: 'white',
              border: 'none',
              padding: '18px 40px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              borderRadius: '12px',
              cursor: 'pointer',
              margin: '10px'
            }}
          >
            🖨️ Print This Page
          </button>
          <button
            onClick={() => {
              const link = document.createElement('a')
              link.href = `https://api.qrserver.com/v1/create-qr-code/?size=1000x1000&data=${encodeURIComponent(currentUrl)}&margin=10&color=1e3a8a`
              link.download = 'AgroLink-QR-Code.png'
              link.click()
              alert('✅ QR Code saved to Downloads folder!')
            }}
            style={{
              background: '#1e3a8a',
              color: 'white',
              border: 'none',
              padding: '18px 40px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              borderRadius: '12px',
              cursor: 'pointer',
              margin: '10px'
            }}
          >
            📥 Save QR Code
          </button>
        </div>
      </div>
    </div>
  )
}
