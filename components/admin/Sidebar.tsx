'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { useTheme } from '@/lib/theme-context'

const menuItems = [
  {
    label: 'Dashboard',
    href: '/admin',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    )
  },
  {
    label: 'Productos',
    href: '/admin/productos',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    )
  },
  {
    label: 'Categorías',
    href: '/admin/categorias',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </svg>
    )
  }
]

export function Sidebar() {
  const pathname = usePathname()
  const { theme } = useTheme()

  return (
    <aside style={{
      width: '250px',
      minHeight: '100vh',
      background: theme === 'dark' ? '#0f172a' : '#1e293b',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      left: 0,
      top: 0,
      transition: 'all 0.3s',
      boxShadow: '2px 0 5px rgba(0,0,0,0.1)'
    }}>
      {/* Logo y nombre del restaurante */}
      <div style={{
        padding: '2rem 1.5rem',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        textAlign: 'center'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          margin: '0 auto 1rem',
          borderRadius: '50%',
          overflow: 'hidden',
          background: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
        }}>
          <Image
            src="/logo.png"  // Ajusta el nombre de tu archivo
            alt="Panchonetti Logo"
            width={70}
            height={70}
            style={{ objectFit: 'contain' }}
            priority
          />
        </div>
        
        <h1 style={{
          fontSize: '1.25rem',
          fontWeight: 'bold',
          marginBottom: '0.25rem',
          letterSpacing: '0.05em'
        }}>
          Panchonetti
        </h1>
        
        <p style={{
          fontSize: '0.75rem',
          color: 'rgba(255,255,255,0.6)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase'
        }}>
          Panel Admin
        </p>
      </div>

      {/* Navegación */}
      <nav style={{
        flex: 1,
        padding: '1rem 0'
      }}>
        <p style={{
          padding: '0 1.5rem',
          fontSize: '0.75rem',
          color: 'rgba(255,255,255,0.4)',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          marginBottom: '0.5rem'
        }}>
          Menú Principal
        </p>
        
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 1.5rem',
                margin: '0.25rem 0',
                color: isActive ? 'white' : 'rgba(255,255,255,0.7)',
                textDecoration: 'none',
                background: isActive 
                  ? theme === 'dark' 
                    ? 'rgba(102, 126, 234, 0.2)' 
                    : 'rgba(102, 126, 234, 0.3)'
                  : 'transparent',
                borderLeft: isActive ? '4px solid #667eea' : '4px solid transparent',
                transition: 'all 0.2s',
                fontSize: '0.875rem',
                fontWeight: isActive ? 600 : 400,
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                  e.currentTarget.style.color = 'white'
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = 'rgba(255,255,255,0.7)'
                }
              }}
            >
              <span style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '24px',
                height: '24px',
                opacity: isActive ? 1 : 0.7
              }}>
                {item.icon}
              </span>
              <span>{item.label}</span>
              
              {isActive && (
                <span style={{
                  position: 'absolute',
                  right: '1rem',
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: '#667eea'
                }}></span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Footer del sidebar */}
      <div style={{
        padding: '1rem 1.5rem',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        fontSize: '0.75rem',
        color: 'rgba(255,255,255,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <span>© 2024 Panchonetti</span>
        <span>v1.0.0</span>
      </div>
    </aside>
  )
}