'use client'

import { useTheme } from '@/lib/theme-context'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export function AdminHeader() {
  const { theme, toggleTheme } = useTheme()
  const router = useRouter()
  const [userEmail, setUserEmail] = useState('')
  const [notifications, setNotifications] = useState(0)

  useEffect(() => {
    getUserEmail()
  }, [])

  const getUserEmail = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      setUserEmail(user.email || '')
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <header style={{
      height: '64px',
      background: theme === 'dark' ? '#1f2937' : '#ffffff',
      borderBottom: `1px solid ${theme === 'dark' ? '#374151' : '#e5e7eb'}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 1.5rem',
      position: 'sticky',
      top: 0,
      zIndex: 10,
      transition: 'all 0.3s',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    }}>
      {/* Título de la sección */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <h2 style={{
          fontSize: '1.125rem',
          fontWeight: 600,
          color: theme === 'dark' ? '#f9fafb' : '#111827'
        }}>
          Panchonetti Admin
        </h2>
      </div>

      {/* Acciones */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem'
      }}>
        {/* Botón de tema con mejor diseño */}
        <button
          onClick={toggleTheme}
          style={{
            padding: '0.5rem',
            background: theme === 'dark' ? '#374151' : '#f3f4f6',
            color: theme === 'dark' ? '#fbbf24' : '#6b7280',
            border: `1px solid ${theme === 'dark' ? '#4b5563' : '#e5e7eb'}`,
            borderRadius: '0.5rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            transition: 'all 0.3s',
            position: 'relative'
          }}
          title={theme === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
        >
          {theme === 'light' ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          )}
        </button>

        {/* Info del usuario */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '0.5rem',
          borderRadius: '0.5rem',
          background: theme === 'dark' ? '#374151' : '#f9fafb',
          border: `1px solid ${theme === 'dark' ? '#4b5563' : '#e5e7eb'}`
        }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '9999px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '0.875rem'
          }}>
            {userEmail ? userEmail[0].toUpperCase() : 'P'}
          </div>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column'
          }}>
            <span style={{
              fontSize: '0.875rem',
              fontWeight: 600,
              color: theme === 'dark' ? '#f9fafb' : '#111827'
            }}>
              Panchonetti
            </span>
            <span style={{
              fontSize: '0.75rem',
              color: theme === 'dark' ? '#9ca3af' : '#6b7280'
            }}>
              {userEmail || 'admin@panchonetti.com'}
            </span>
          </div>
        </div>

        {/* Botón de logout */}
        <button
          onClick={handleLogout}
          style={{
            padding: '0.5rem 1rem',
            background: theme === 'dark' ? '#374151' : '#fee2e2',
            color: theme === 'dark' ? '#fca5a5' : '#dc2626',
            border: `1px solid ${theme === 'dark' ? '#4b5563' : '#fecaca'}`,
            borderRadius: '0.5rem',
            cursor: 'pointer',
            fontSize: '0.875rem',
            fontWeight: 500,
            transition: 'all 0.2s',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Salir
        </button>
      </div>
    </header>
  )
}