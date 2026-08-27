'use client'

import { useEffect, useState } from 'react'
import { supabase, MenuItemWithCategory } from '@/lib/supabase'
import { useTheme } from '@/lib/theme-context'
import Link from 'next/link'

export default function DashboardPage() {
  const { theme } = useTheme()
  const [stats, setStats] = useState({
    totalItems: 0,
    availableItems: 0,
    unavailableItems: 0,
    categories: 0
  })
  const [recentItems, setRecentItems] = useState<MenuItemWithCategory[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const { data: items, error } = await supabase
        .from('menu_items')
        .select(`
          *,
          categories (
            id,
            name
          )
        `)
        .order('created_at', { ascending: false })

      if (error) throw error

      if (items) {
        const categories = new Set(items.map(item => item.categories?.name || 'Sin categoría'))
        
        setStats({
          totalItems: items.length,
          availableItems: items.filter(item => item.available).length,
          unavailableItems: items.filter(item => !item.available).length,
          categories: categories.size
        })

        setRecentItems(items.slice(0, 5))
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const cardStyle = {
    background: theme === 'dark' ? '#1f2937' : '#ffffff',
    borderRadius: '0.75rem',
    padding: '1.5rem',
    boxShadow: theme === 'dark' 
      ? '0 1px 3px 0 rgba(0, 0, 0, 0.3)' 
      : '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s',
    border: `1px solid ${theme === 'dark' ? '#374151' : '#e5e7eb'}`
  }

  const statCards = [
    {
      label: 'Total de Items',
      value: stats.totalItems,
      icon: '📦',
      color: '#667eea',
      bgColor: theme === 'dark' ? 'rgba(102, 126, 234, 0.1)' : 'rgba(102, 126, 234, 0.1)'
    },
    {
      label: 'Disponibles',
      value: stats.availableItems,
      icon: '✅',
      color: '#10b981',
      bgColor: theme === 'dark' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.1)'
    },
    {
      label: 'No Disponibles',
      value: stats.unavailableItems,
      icon: '❌',
      color: '#ef4444',
      bgColor: theme === 'dark' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.1)'
    },
    {
      label: 'Categorías',
      value: stats.categories,
      icon: '🏷️',
      color: '#f59e0b',
      bgColor: theme === 'dark' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.1)'
    }
  ]

  if (loading) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '3rem 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem'
      }}>
        <div style={{
          width: '48px',
          height: '48px',
          border: '4px solid #e5e7eb',
          borderTop: '4px solid #667eea',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
        <p style={{ color: theme === 'dark' ? '#9ca3af' : '#6b7280' }}>
          Cargando dashboard...
        </p>
      </div>
    )
  }

  return (
    <div>
      {/* Header del dashboard */}
      <div style={{
        marginBottom: '2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div>
          <h1 style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            color: theme === 'dark' ? '#f9fafb' : '#111827',
            marginBottom: '0.5rem'
          }}>
            Bienvenido a Panchonetti
          </h1>
          <p style={{
            color: theme === 'dark' ? '#9ca3af' : '#6b7280',
            fontSize: '1rem'
          }}>
            Resumen general de tu restaurante
          </p>
        </div>
        
        <Link
          href="/admin/productos"
          style={{
            padding: '0.75rem 1.5rem',
            background: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            cursor: 'pointer',
            fontSize: '0.875rem',
            fontWeight: 500,
            textDecoration: 'none',
            transition: 'all 0.2s',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Agregar Item
        </Link>
      </div>

      {/* Cards de estadísticas */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        {statCards.map((stat) => (
          <div key={stat.label} style={{
            ...cardStyle,
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: stat.color
            }}></div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1rem'
            }}>
              <span style={{ 
                fontSize: '2rem',
                background: stat.bgColor,
                padding: '0.75rem',
                borderRadius: '0.75rem'
              }}>
                {stat.icon}
              </span>
            </div>
            
            <div style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              color: theme === 'dark' ? '#f9fafb' : '#111827'
            }}>
              {stat.value}
            </div>
            
            <div style={{
              fontSize: '0.875rem',
              color: theme === 'dark' ? '#9ca3af' : '#6b7280',
              marginTop: '0.25rem'
            }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Items recientes */}
      <div style={cardStyle}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.5rem'
        }}>
          <h2 style={{
            fontSize: '1.25rem',
            fontWeight: 'bold',
            color: theme === 'dark' ? '#f9fafb' : '#111827'
          }}>
            Items Recientes
          </h2>
          
          <Link
            href="/admin/productos"
            style={{
              color: '#667eea',
              textDecoration: 'none',
              fontSize: '0.875rem',
              fontWeight: 500
            }}
          >
            Ver todos
          </Link>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {recentItems.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '2rem',
              color: theme === 'dark' ? '#9ca3af' : '#6b7280'
            }}>
              No hay items registrados aún
            </div>
          ) : (
            recentItems.map((item) => (
              <div key={item.id} style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem',
                background: theme === 'dark' ? '#374151' : '#f9fafb',
                borderRadius: '0.5rem',
                transition: 'all 0.2s',
                border: `1px solid ${theme === 'dark' ? '#4b5563' : '#e5e7eb'}`
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  {item.image_url ? (
                    <img
                      src={item.image_url}
                      alt={item.name}
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '0.5rem',
                        objectFit: 'cover'
                      }}
                    />
                  ) : (
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '0.5rem',
                      background: theme === 'dark' ? '#4b5563' : '#e5e7eb',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.25rem'
                    }}>
                      🍽️
                    </div>
                  )}
                  <div>
                    <div style={{
                      fontWeight: 500,
                      color: theme === 'dark' ? '#f9fafb' : '#111827'
                    }}>
                      {item.name}
                    </div>
                    <div style={{
                      fontSize: '0.875rem',
                      color: theme === 'dark' ? '#9ca3af' : '#6b7280',
                      marginTop: '0.25rem'
                    }}>
                      {item.categories?.name || 'Sin categoría'}
                    </div>
                  </div>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <span style={{
                    fontSize: '1.125rem',
                    fontWeight: 'bold',
                    color: '#10b981'
                  }}>
                    ${item.price.toLocaleString('es-AR')}
                  </span>
                  <span style={{
                    padding: '0.25rem 0.5rem',
                    fontSize: '0.75rem',
                    borderRadius: '9999px',
                    background: item.available 
                      ? theme === 'dark' ? '#065f46' : '#d1fae5'
                      : theme === 'dark' ? '#991b1b' : '#fee2e2',
                    color: item.available 
                      ? theme === 'dark' ? '#6ee7b7' : '#065f46'
                      : theme === 'dark' ? '#fca5a5' : '#991b1b'
                  }}>
                    {item.available ? 'Disponible' : 'No disponible'}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}