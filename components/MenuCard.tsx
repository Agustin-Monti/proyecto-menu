'use client'

import { MenuItemWithCategory } from '@/lib/supabase'
import { useState } from 'react'

interface MenuCardProps {
  item: MenuItemWithCategory
}

export function MenuCard({ item }: MenuCardProps) {
  const [imageError, setImageError] = useState(false)

  return (
    <div style={{
      background: 'white',
      borderRadius: '0.75rem',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      display: 'flex',
      flexDirection: 'row',
      overflow: 'hidden',
      transition: 'box-shadow 0.3s ease, transform 0.3s ease',
      cursor: 'pointer',
      minHeight: '120px',
      position: 'relative'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)'
      e.currentTarget.style.transform = 'translateY(-2px)'
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)'
      e.currentTarget.style.transform = 'translateY(0)'
    }}
    >
      {/* Imagen del producto (lado izquierdo) */}
      <div style={{
        width: '120px',
        minHeight: '120px',
        flexShrink: 0,
        background: '#f3f4f6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {item.image_url && !imageError ? (
          <img
            src={item.image_url}
            alt={item.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              position: 'absolute',
              top: 0,
              left: 0
            }}
            onError={() => setImageError(true)}
          />
        ) : (
          <span style={{
            fontSize: '2.5rem',
            opacity: 0.4
          }}>
            🍽️
          </span>
        )}
      </div>

      {/* Contenido del producto (lado derecho) */}
      <div style={{
        flex: 1,
        padding: '1rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}>
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '0.5rem',
            gap: '0.5rem'
          }}>
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: 600,
              color: '#1f2937',
              margin: 0,
              flex: 1
            }}>
              {item.name}
            </h3>
            
            {!item.available && (
              <span style={{
                padding: '0.25rem 0.5rem',
                backgroundColor: '#fee2e2',
                color: '#dc2626',
                fontSize: '0.75rem',
                fontWeight: 500,
                borderRadius: '9999px',
                whiteSpace: 'nowrap'
              }}>
                No disponible
              </span>
            )}
          </div>

          {item.description && (
            <p style={{
              color: '#6b7280',
              fontSize: '0.875rem',
              margin: '0 0 0.75rem 0',
              lineHeight: '1.4',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>
              {item.description}
            </p>
          )}
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <span style={{
            fontSize: '1.25rem',
            fontWeight: 'bold',
            color: '#059669'
          }}>
            ${item.price.toLocaleString('es-AR', {
              minimumFractionDigits: 0,
              maximumFractionDigits: 2
            })}
          </span>
          
          {item.available && (
            <span style={{
              fontSize: '0.75rem',
              color: '#9ca3af',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}>
              <span style={{
                width: '0.5rem',
                height: '0.5rem',
                backgroundColor: '#10b981',
                borderRadius: '9999px',
                animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
              }}></span>
              Disponible
            </span>
          )}
        </div>
      </div>
    </div>
  )
}