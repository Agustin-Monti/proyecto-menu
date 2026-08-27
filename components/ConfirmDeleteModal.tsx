'use client'

import { useState } from 'react'
import { Modal } from './Modal'
import { useTheme } from '@/lib/theme-context'

interface ConfirmDeleteModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void | Promise<void>
  itemName: string
  itemType?: string
  message?: React.ReactNode  // Cambiado de string a React.ReactNode
}

export function ConfirmDeleteModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  itemName,
  itemType = 'elemento',
  message
}: ConfirmDeleteModalProps) {
  const { theme } = useTheme()
  const [loading, setLoading] = useState(false)

  const handleConfirm = async () => {
    setLoading(true)
    try {
      await onConfirm()
      onClose()
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirmar Eliminación">
      <div style={{
        textAlign: 'center',
        padding: '1rem 0'
      }}>
        {/* Icono de advertencia */}
        <div style={{
          width: '64px',
          height: '64px',
          margin: '0 auto 1rem',
          borderRadius: '50%',
          background: theme === 'dark' ? '#7f1d1d' : '#fee2e2',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={theme === 'dark' ? '#fca5a5' : '#dc2626'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </div>

        <p style={{
          fontSize: '1rem',
          color: theme === 'dark' ? '#f9fafb' : '#111827',
          marginBottom: '0.5rem',
          fontWeight: 500
        }}>
          ¿Estás seguro de eliminar {itemType === 'categoría' ? 'esta' : 'este'} {itemType}?
        </p>
        
        <p style={{
          fontSize: '0.875rem',
          color: theme === 'dark' ? '#9ca3af' : '#6b7280',
          marginBottom: '1.5rem',
          lineHeight: '1.5'
        }}>
          {message || (
            <>
              <strong style={{
                color: theme === 'dark' ? '#fca5a5' : '#dc2626'
              }}>
                "{itemName}"
              </strong> será eliminado permanentemente.
              <br />
              Esta acción no se puede deshacer.
            </>
          )}
        </p>

        {/* Botones */}
        <div style={{
          display: 'flex',
          gap: '0.75rem'
        }}>
          <button
            onClick={onClose}
            disabled={loading}
            style={{
              flex: 1,
              padding: '0.75rem',
              background: theme === 'dark' ? '#374151' : '#f3f4f6',
              color: theme === 'dark' ? '#f9fafb' : '#374151',
              border: `1px solid ${theme === 'dark' ? '#4b5563' : '#e5e7eb'}`,
              borderRadius: '0.5rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '0.875rem',
              fontWeight: 500,
              transition: 'all 0.2s'
            }}
          >
            Cancelar
          </button>
          
          <button
            onClick={handleConfirm}
            disabled={loading}
            style={{
              flex: 1,
              padding: '0.75rem',
              background: loading ? '#9ca3af' : '#dc2626',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '0.875rem',
              fontWeight: 500,
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}
          >
            {loading ? (
              <>
                <span style={{
                  width: '16px',
                  height: '16px',
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTop: '2px solid white',
                  borderRadius: '50%',
                  animation: 'spin 0.6s linear infinite'
                }}></span>
                Eliminando...
              </>
            ) : (
              'Eliminar'
            )}
          </button>
        </div>
      </div>
    </Modal>
  )
}