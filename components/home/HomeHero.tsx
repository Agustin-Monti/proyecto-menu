'use client'

import Image from 'next/image'

export function HomeHero() {
  return (
    <section id="hero" style={{
      position: 'relative',
      maxWidth: '480px',
      margin: '0 auto',
      padding: '1.5rem 1rem 1rem'
    }}>
      {/* Imagen principal */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '200px',
        borderRadius: '1rem',
        overflow: 'hidden',
        marginBottom: '1rem'
      }}>
        <Image
          src="/hero-image.jpg" // Cambia por tu imagen
          alt="Panchonetti Restaurante"
          fill
          style={{ objectFit: 'cover' }}
          priority
        />
        {/* Overlay oscuro */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'
        }}></div>
        
        {/* Texto sobre la imagen */}
        <div style={{
          position: 'absolute',
          bottom: '1rem',
          left: '1rem',
          right: '1rem'
        }}>
          <h2 style={{
            color: 'white',
            fontSize: '1.5rem',
            fontWeight: 'bold',
            margin: 0
          }}>
            Comida Casera
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.8)',
            fontSize: '0.875rem',
            margin: '0.25rem 0 0'
          }}>
            Sabor tradicional italiano
          </p>
        </div>
      </div>

      {/* Horarios */}
      <div id="horarios" style={{
        background: 'rgba(31, 41, 55, 0.8)',
        borderRadius: '1rem',
        padding: '1rem',
        border: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '0.75rem'
        }}>
          <span style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'rgba(102, 126, 234, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#667eea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </span>
          <h3 style={{
            color: 'white',
            fontSize: '1rem',
            fontWeight: 600,
            margin: 0
          }}>
            Horarios de Atención
          </h3>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem'
        }}>
          {/* Días */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0.5rem 0.75rem',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '0.5rem'
          }}>
            <span style={{
              color: 'rgba(255,255,255,0.8)',
              fontSize: '0.875rem'
            }}>
              Viernes a Domingos
            </span>
            <span style={{
              color: '#667eea',
              fontSize: '0.875rem',
              fontWeight: 600
            }}>
              20:00 - 00:00
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}