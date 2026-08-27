'use client'

import { useState, useEffect } from 'react'
import { MenuItemWithCategory, Category } from '@/lib/supabase'
import { HomeMenuItem } from './HomeMenuItem'

interface HomeMenuProps {
  items: MenuItemWithCategory[]
  categories: Category[]
}

export function HomeMenu({ items, categories }: HomeMenuProps) {
  const [activeCategory, setActiveCategory] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  // Filtrar items
  const filteredItems = items.filter(item => {
    const matchesCategory = !activeCategory || item.category_id === activeCategory
    const matchesSearch = !searchTerm || 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // Agrupar por categoría
  const groupedItems = filteredItems.reduce((acc, item) => {
    const categoryName = item.categories?.name || 'Sin categoría'
    if (!acc[categoryName]) {
      acc[categoryName] = []
    }
    acc[categoryName].push(item)
    return acc
  }, {} as Record<string, MenuItemWithCategory[]>)

  return (
    <section id="menu" style={{
      maxWidth: '480px',
      margin: '0 auto',
      padding: '1rem'
    }}>
      {/* Título */}
      <div style={{
        textAlign: 'center',
        marginBottom: '1.5rem'
      }}>
        <h2 style={{
          color: 'white',
          fontSize: '1.5rem',
          fontWeight: 'bold',
          margin: 0
        }}>
          Nuestro Menú
        </h2>
        <p style={{
          color: 'rgba(255,255,255,0.6)',
          fontSize: '0.875rem',
          margin: '0.25rem 0 0'
        }}>
          Platos caseros para disfrutar
        </p>
      </div>

      {/* Contenedor de filtros sticky */}
      <div style={{
        position: 'sticky',
        top: '60px', // Altura del header
        zIndex: 40,
        background: '#111827', // Fondo sólido
        paddingBottom: '0.75rem',
        marginBottom: '0.75rem',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        {/* Buscador */}
        <div style={{
          marginBottom: '0.5rem'
        }}>
          <input
            type="text"
            placeholder="Buscar plato..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem 1rem',
              background: '#1f2937',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '0.75rem',
              color: 'white',
              fontSize: '0.875rem',
              outline: 'none',
              boxSizing: 'border-box',
              transition: 'border-color 0.2s'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#667eea'
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'
            }}
          />
        </div>

        {/* Categorías */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          overflowX: 'auto',
          padding: '0.25rem 0',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}>
          <button
            onClick={() => setActiveCategory(null)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '9999px',
              border: activeCategory === null ? '1px solid #667eea' : '1px solid rgba(255, 255, 255, 0.2)',
              background: activeCategory === null ? '#667eea' : 'transparent',
              color: 'white',
              fontSize: '0.75rem',
              fontWeight: 500,
              whiteSpace: 'nowrap',
              cursor: 'pointer',
              transition: 'all 0.2s',
              flexShrink: 0
            }}
          >
            Todos
          </button>
          
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                border: activeCategory === category.id ? '1px solid #667eea' : '1px solid rgba(255, 255, 255, 0.2)',
                background: activeCategory === category.id ? '#667eea' : 'transparent',
                color: 'white',
                fontSize: '0.75rem',
                fontWeight: 500,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                transition: 'all 0.2s',
                flexShrink: 0
              }}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de items */}
      <div style={{ marginTop: '0.5rem' }}>
        {Object.entries(groupedItems).map(([categoryName, categoryItems]) => (
          <div key={categoryName} style={{ marginBottom: '1.5rem' }}>
            <h3 style={{
              color: '#667eea',
              fontSize: '1rem',
              fontWeight: 600,
              margin: '0 0 0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              {categoryName}
            </h3>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}>
              {categoryItems.map(item => (
                <HomeMenuItem key={item.id} item={item} />
              ))}
            </div>
          </div>
        ))}

        {filteredItems.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '2rem 0',
            color: 'rgba(255,255,255,0.5)'
          }}>
            <p style={{ fontSize: '1rem', margin: 0 }}>
              No hay platos disponibles
            </p>
          </div>
        )}
      </div>
    </section>
  )
}