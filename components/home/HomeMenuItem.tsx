'use client'

import { MenuItemWithCategory } from '@/lib/supabase'
import { useState } from 'react'
import { ImageModal } from './ImageModal'

interface HomeMenuItemProps {
  item: MenuItemWithCategory
}

export function HomeMenuItem({ item }: HomeMenuItemProps) {
  const [imageError, setImageError] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [imageModalOpen, setImageModalOpen] = useState(false)

  return (
    <>
      <div style={{
        background: 'rgba(31, 41, 55, 0.6)',
        borderRadius: '0.75rem',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        transition: 'all 0.3s'
      }}>
        {/* Imagen si existe */}
        {item.image_url && !imageError && (
          <div 
            style={{
              position: 'relative',
              width: '100%',
              height: '180px',
              overflow: 'hidden',
              cursor: 'pointer'
            }}
            onClick={() => setImageModalOpen(true)}
          >
            <img
              src={item.image_url}
              alt={item.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.3s ease'
              }}
              onError={() => setImageError(true)}
            />
            {/* Overlay con icono de zoom */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(17, 24, 39, 0.7), transparent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: 0,
              transition: 'opacity 0.3s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
            onMouseLeave={(e) => e.currentTarget.style.opacity = '0'}
            >
              <span style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
              </span>
            </div>
          </div>
        )}

        {/* Contenido */}
        <div style={{
          padding: '0.75rem 1rem'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '0.75rem'
          }}>
            <div style={{ flex: 1 }}>
              <h3 style={{
                color: 'white',
                fontSize: '1rem',
                fontWeight: 600,
                margin: 0
              }}>
                {item.name}
              </h3>
              
              {item.description && (
                <p style={{
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: '0.875rem',
                  margin: '0.25rem 0 0',
                  lineHeight: '1.4',
                  display: expanded ? 'block' : '-webkit-box',
                  WebkitLineClamp: expanded ? undefined : 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  cursor: 'pointer'
                }}
                onClick={() => setExpanded(!expanded)}
                >
                  {item.description}
                </p>
              )}
            </div>

            <span style={{
              color: '#10b981',
              fontSize: '1.125rem',
              fontWeight: 'bold',
              whiteSpace: 'nowrap'
            }}>
              ${item.price.toLocaleString('es-AR')}
            </span>
          </div>

          {/* Indicador de expandir */}
          {item.description && item.description.length > 50 && (
            <div style={{
              textAlign: 'center',
              marginTop: '0.5rem'
            }}>
              <span 
                onClick={() => setExpanded(!expanded)}
                style={{
                  color: '#667eea',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  textDecoration: 'underline'
                }}
              >
                {expanded ? 'Ver menos' : 'Ver más'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Modal de imagen */}
      <ImageModal
        isOpen={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
        imageUrl={item.image_url || ''}
        itemName={item.name}
      />
    </>
  )
}