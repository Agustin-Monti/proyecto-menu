'use client'

import { useState } from 'react'
import Image from 'next/image'

export function HomeHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
  }

  return (
    <>
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: '#111827',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        height: '60px',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div style={{
          maxWidth: '480px',
          margin: '0 auto',
          padding: '0 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%'
        }}>
          {/* Logo y nombre */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              overflow: 'hidden',
              background: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Image
                src="/logo.png"
                alt="Panchonetti"
                width={30}
                height={30}
                style={{ objectFit: 'contain' }}
              />
            </div>
            <h1 style={{
              fontSize: '1.125rem',
              fontWeight: 'bold',
              color: 'white',
              margin: 0
            }}>
              Panchonetti
            </h1>
          </div>

          {/* Botón hamburguesa */}
          <button
            onClick={toggleMenu}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '0.5rem',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              background: 'transparent',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              padding: 0
            }}
            aria-label="Menú"
          >
            <span style={{
              width: '18px',
              height: '2px',
              background: 'white',
              borderRadius: '2px',
              transition: 'all 0.3s',
              transform: menuOpen ? 'rotate(45deg) translate(2px, 2px)' : 'none'
            }}></span>
            <span style={{
              width: '18px',
              height: '2px',
              background: 'white',
              borderRadius: '2px',
              transition: 'all 0.3s',
              opacity: menuOpen ? 0 : 1
            }}></span>
            <span style={{
              width: '18px',
              height: '2px',
              background: 'white',
              borderRadius: '2px',
              transition: 'all 0.3s',
              transform: menuOpen ? 'rotate(-45deg) translate(2px, -2px)' : 'none'
            }}></span>
          </button>
        </div>
      </header>

      {/* Menú desplegable */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: '60px',
          left: 0,
          right: 0,
          background: '#111827',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '1rem',
          animation: 'fadeIn 0.3s ease-out',
          zIndex: 49
        }}>
          <nav style={{
            maxWidth: '480px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem'
          }}>
            <a href="#menu" onClick={toggleMenu} style={{
              padding: '0.75rem 1rem',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '0.5rem',
              background: 'rgba(255, 255, 255, 0.05)',
              fontSize: '0.875rem',
              transition: 'background 0.2s'
            }}>
              Ver Menú
            </a>
            <a href="#horarios" onClick={toggleMenu} style={{
              padding: '0.75rem 1rem',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '0.5rem',
              background: 'rgba(255, 255, 255, 0.05)',
              fontSize: '0.875rem',
              transition: 'background 0.2s'
            }}>
              Horarios
            </a>
            <a href="#contacto" onClick={toggleMenu} style={{
              padding: '0.75rem 1rem',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '0.5rem',
              background: 'rgba(255, 255, 255, 0.05)',
              fontSize: '0.875rem',
              transition: 'background 0.2s'
            }}>
              Contacto
            </a>
          </nav>
        </div>
      )}

      {/* Espaciador para compensar el header fixed */}
      <div style={{ height: '60px' }}></div>
    </>
  )
}