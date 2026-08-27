'use client'

export function HomeFooter() {
  return (
    <footer id="contacto" style={{
      maxWidth: '480px',
      margin: '0 auto',
      padding: '2rem 1rem',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      textAlign: 'center'
    }}>
      <div style={{
        marginBottom: '1rem'
      }}>
        <h3 style={{
          color: 'white',
          fontSize: '1rem',
          fontWeight: 600,
          margin: 0
        }}>
          Panchonetti
        </h3>
        <p style={{
          color: 'rgba(255,255,255,0.6)',
          fontSize: '0.875rem',
          margin: '0.25rem 0 0'
        }}>
          Comida casera italiana
        </p>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '1rem',
        marginBottom: '1rem'
      }}>
        {/* Instagram */}
        <a href="#" style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          textDecoration: 'none',
          transition: 'background 0.2s'
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </a>
        
        {/* WhatsApp */}
        <a href="#" style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          textDecoration: 'none',
          transition: 'background 0.2s'
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        </a>
      </div>

      <p style={{
        color: 'rgba(255,255,255,0.4)',
        fontSize: '0.75rem',
        margin: 0
      }}>
        © 2024 Panchonetti - Todos los derechos reservados
      </p>
    </footer>
  )
}