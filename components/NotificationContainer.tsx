'use client'

import { useNotification } from '@/lib/notification-context'
import { useTheme } from '@/lib/theme-context'

export function NotificationContainer() {
  const { notifications, removeNotification } = useNotification()
  const { theme } = useTheme()

  const getNotificationStyles = (type: string) => {
    const styles = {
      success: {
        background: theme === 'dark' ? '#065f46' : '#10b981',
        color: 'white',
        icon: (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        )
      },
      error: {
        background: theme === 'dark' ? '#991b1b' : '#ef4444',
        color: 'white',
        icon: (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
        )
      },
      warning: {
        background: theme === 'dark' ? '#92400e' : '#f59e0b',
        color: 'white',
        icon: (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        )
      },
      info: {
        background: theme === 'dark' ? '#1e40af' : '#3b82f6',
        color: 'white',
        icon: (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        )
      }
    }
    return styles[type as keyof typeof styles] || styles.info
  }

  if (notifications.length === 0) return null

  return (
    <div style={{
      position: 'fixed',
      top: '80px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
      alignItems: 'center',
      pointerEvents: 'none',
      maxWidth: '90%',
      width: '400px'
    }}>
      {notifications.map((notification) => {
        const styles = getNotificationStyles(notification.type)
        
        return (
          <div
            key={notification.id}
            style={{
              background: styles.background,
              color: styles.color,
              padding: '1rem 1.25rem',
              borderRadius: '0.75rem',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              animation: 'slideDown 0.3s ease-out',
              pointerEvents: 'auto',
              minWidth: '300px',
              maxWidth: '100%',
              position: 'relative'
            }}
          >
            <span style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              {styles.icon}
            </span>
            
            <span style={{
              flex: 1,
              fontSize: '0.875rem',
              fontWeight: 500,
              lineHeight: '1.4'
            }}>
              {notification.message}
            </span>
            
            <button
              onClick={() => removeNotification(notification.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: styles.color,
                cursor: 'pointer',
                padding: '0.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: 0.7,
                transition: 'opacity 0.2s',
                flexShrink: 0
              }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '0.7'}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Barra de progreso */}
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              height: '3px',
              background: 'rgba(255, 255, 255, 0.3)',
              borderRadius: '0 0 0.75rem 0.75rem',
              animation: `progress ${notification.duration || 3000}ms linear forwards`
            }}></div>
          </div>
        )
      })}
    </div>
  )
}