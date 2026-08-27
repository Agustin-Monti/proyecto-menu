'use client'

import { useState } from 'react'
import { MenuItem, supabase } from '@/lib/supabase'

interface MenuTableProps {
  items: MenuItem[]
  onItemUpdated: () => void
}

export function MenuTable({ items, onItemUpdated }: MenuTableProps) {
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [loading, setLoading] = useState(false)

  // Obtener categorías únicas
  const categories = Array.from(new Set(items.map(item => item.category)))

  // Filtrar items
  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !categoryFilter || item.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  // Agrupar por categoría
  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = []
    }
    acc[item.category].push(item)
    return acc
  }, {} as Record<string, MenuItem[]>)

  const handleToggleAvailability = async (id: number, available: boolean) => {
    setLoading(true)
    try {
      const { error } = await supabase
        .from('menu_items')
        .update({ available })
        .eq('id', id)

      if (error) throw error
      onItemUpdated()
    } catch (error) {
      console.error('Error al actualizar:', error)
      alert('Error al actualizar disponibilidad')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`¿Estás seguro de eliminar "${name}"?`)) return

    setLoading(true)
    try {
      const { error } = await supabase
        .from('menu_items')
        .delete()
        .eq('id', id)

      if (error) throw error
      onItemUpdated()
    } catch (error) {
      console.error('Error al eliminar:', error)
      alert('Error al eliminar item')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveEdit = async () => {
    if (!editingItem) return

    setLoading(true)
    try {
      const { error } = await supabase
        .from('menu_items')
        .update({
          name: editingItem.name,
          description: editingItem.description,
          price: editingItem.price,
          category: editingItem.category,
          image_url: editingItem.image_url
        })
        .eq('id', editingItem.id)

      if (error) throw error
      
      setEditingItem(null)
      onItemUpdated()
      alert('Item actualizado correctamente')
    } catch (error) {
      console.error('Error al actualizar:', error)
      alert('Error al actualizar item')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      background: 'white',
      borderRadius: '0.75rem',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
    }}>
      {/* Header y filtros */}
      <div style={{ padding: '1.5rem', borderBottom: '1px solid #e5e7eb' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          Items del Menú ({items.length})
        </h2>
        
        <div style={{ display: 'flex', gap: '0.75rem', flexDirection: 'column' }}>
          <input
            type="text"
            placeholder="Buscar item..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.5rem',
              fontSize: '0.875rem'
            }}
          />
          
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.5rem',
              fontSize: '0.875rem'
            }}
          >
            <option value="">Todas las categorías</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Modal de edición */}
      {editingItem && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50,
          padding: '1rem'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '0.75rem',
            padding: '1.5rem',
            maxWidth: '500px',
            width: '100%'
          }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              Editar Item
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <input
                type="text"
                value={editingItem.name}
                onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                placeholder="Nombre"
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.5rem'
                }}
              />
              
              <textarea
                value={editingItem.description || ''}
                onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                placeholder="Descripción"
                rows={3}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.5rem'
                }}
              />
              
              <input
                type="number"
                step="0.01"
                value={editingItem.price}
                onChange={(e) => setEditingItem({ ...editingItem, price: parseFloat(e.target.value) })}
                placeholder="Precio"
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.5rem'
                }}
              />
              
              <input
                type="text"
                value={editingItem.category}
                onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                placeholder="Categoría"
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.5rem'
                }}
              />
              
              <input
                type="url"
                value={editingItem.image_url || ''}
                onChange={(e) => setEditingItem({ ...editingItem, image_url: e.target.value })}
                placeholder="URL de imagen"
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.5rem'
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button
                onClick={handleSaveEdit}
                disabled={loading}
                style={{
                  flex: 1,
                  padding: '0.5rem',
                  background: loading ? '#9ca3af' : '#667eea',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.5rem',
                  cursor: loading ? 'not-allowed' : 'pointer'
                }}
              >
                Guardar
              </button>
              <button
                onClick={() => setEditingItem(null)}
                style={{
                  flex: 1,
                  padding: '0.5rem',
                  background: '#e5e7eb',
                  color: '#374151',
                  border: 'none',
                  borderRadius: '0.5rem',
                  cursor: 'pointer'
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lista de items */}
      <div>
        {Object.entries(groupedItems).map(([category, categoryItems]) => (
          <div key={category}>
            <div style={{ 
              background: '#f9fafb', 
              padding: '0.75rem 1.5rem',
              borderTop: '1px solid #e5e7eb'
            }}>
              <h3 style={{ 
                fontSize: '0.875rem', 
                fontWeight: 600, 
                color: '#374151' 
              }}>
                {category} ({categoryItems.length})
              </h3>
            </div>
            
            {categoryItems.map((item) => (
              <div key={item.id} style={{ 
                padding: '1rem 1.5rem',
                borderTop: '1px solid #f3f4f6'
              }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  gap: '1rem'
                }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <h4 style={{ fontWeight: 500, color: '#1f2937' }}>
                        {item.name}
                      </h4>
                      <span style={{
                        padding: '0.25rem 0.5rem',
                        fontSize: '0.75rem',
                        borderRadius: '9999px',
                        background: item.available ? '#d1fae5' : '#fee2e2',
                        color: item.available ? '#065f46' : '#991b1b'
                      }}>
                        {item.available ? 'Disponible' : 'No disponible'}
                      </span>
                    </div>
                    
                    <div style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.25rem' }}>
                      ${item.price.toLocaleString('es-AR')}
                      {item.description && (
                        <span style={{ marginLeft: '0.5rem', color: '#9ca3af' }}>
                          - {item.description.substring(0, 50)}
                          {item.description.length > 50 ? '...' : ''}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      onClick={() => handleToggleAvailability(item.id, !item.available)}
                      disabled={loading}
                      style={{
                        padding: '0.375rem 0.75rem',
                        fontSize: '0.875rem',
                        borderRadius: '0.5rem',
                        border: 'none',
                        cursor: 'pointer',
                        background: item.available ? '#fef3c7' : '#d1fae5',
                        color: item.available ? '#92400e' : '#065f46',
                        transition: 'background-color 0.2s'
                      }}
                    >
                      {item.available ? 'Deshabilitar' : 'Habilitar'}
                    </button>
                    
                    <button
                      onClick={() => setEditingItem(item)}
                      style={{
                        padding: '0.375rem 0.75rem',
                        fontSize: '0.875rem',
                        borderRadius: '0.5rem',
                        border: 'none',
                        cursor: 'pointer',
                        background: '#dbeafe',
                        color: '#1e40af',
                        transition: 'background-color 0.2s'
                      }}
                    >
                      Editar
                    </button>
                    
                    <button
                      onClick={() => handleDelete(item.id, item.name)}
                      disabled={loading}
                      style={{
                        padding: '0.375rem 0.75rem',
                        fontSize: '0.875rem',
                        borderRadius: '0.5rem',
                        border: 'none',
                        cursor: 'pointer',
                        background: '#fee2e2',
                        color: '#991b1b',
                        transition: 'background-color 0.2s'
                      }}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}

        {filteredItems.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem 0', color: '#6b7280' }}>
            No se encontraron items
          </div>
        )}
      </div>
    </div>
  )
}