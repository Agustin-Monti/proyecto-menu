'use client'

import { useEffect, useState } from 'react'
import { supabase, Category } from '@/lib/supabase'
import { useTheme } from '@/lib/theme-context'
import { useNotification } from '@/lib/notification-context'
import { ConfirmDeleteModal } from '@/components/ConfirmDeleteModal'

export default function CategoriasPage() {
  const { theme } = useTheme()
  const { showNotification } = useNotification()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    display_order: 0
  })

  useEffect(() => {
    loadCategories()
  }, [])

  const loadCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('display_order')
        .order('name')

      if (error) throw error
      if (data) setCategories(data)
    } catch (error) {
      console.error('Error:', error)
      showNotification('Error al cargar categorías', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      if (editingCategory) {
        // Actualizar categoría existente
        const { error } = await supabase
          .from('categories')
          .update({
            name: formData.name,
            description: formData.description,
            display_order: formData.display_order
          })
          .eq('id', editingCategory.id)

        if (error) throw error
        showNotification('Categoría actualizada correctamente', 'success')
      } else {
        // Crear nueva categoría
        const { error } = await supabase
          .from('categories')
          .insert([{
            name: formData.name,
            description: formData.description || null,
            display_order: formData.display_order
          }])

        if (error) throw error
        showNotification('Categoría creada correctamente', 'success')
      }

      // Limpiar formulario
      setFormData({ name: '', description: '', display_order: 0 })
      setEditingCategory(null)
      setShowForm(false)
      loadCategories()
    } catch (error: any) {
      console.error('Error:', error)
      showNotification(error.message || 'Error al guardar categoría', 'error')
    }
  }

  const handleEdit = (category: Category) => {
    setEditingCategory(category)
    setFormData({
      name: category.name,
      description: category.description || '',
      display_order: category.display_order
    })
    setShowForm(true)
  }

  const handleDeleteClick = (category: Category) => {
    setCategoryToDelete(category)
    setDeleteModalOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if (!categoryToDelete) return

    try {
      // Verificar si hay items usando esta categoría
      const { data: itemsCount, error: countError } = await supabase
        .from('menu_items')
        .select('id', { count: 'exact' })
        .eq('category_id', categoryToDelete.id)

      if (countError) throw countError

      if (itemsCount && itemsCount.length > 0) {
        showNotification(
          `No se puede eliminar la categoría porque tiene ${itemsCount.length} items asociados`, 
          'warning',
          4000
        )
        return
      }

      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', categoryToDelete.id)

      if (error) throw error
      
      showNotification('Categoría eliminada correctamente', 'success')
      loadCategories()
    } catch (error: any) {
      console.error('Error:', error)
      showNotification(error.message || 'Error al eliminar categoría', 'error')
      throw error // Para que el modal no se cierre si hay error
    }
  }

  const handleToggleActive = async (id: number, isActive: boolean) => {
    try {
      const { error } = await supabase
        .from('categories')
        .update({ is_active: !isActive })
        .eq('id', id)

      if (error) throw error
      
      showNotification(
        isActive ? 'Categoría desactivada' : 'Categoría activada', 
        isActive ? 'info' : 'success'
      )
      loadCategories()
    } catch (error) {
      console.error('Error:', error)
      showNotification('Error al actualizar categoría', 'error')
    }
  }

  const cardStyle = {
    background: theme === 'dark' ? '#1f2937' : '#ffffff',
    borderRadius: '0.75rem',
    padding: '1.5rem',
    boxShadow: theme === 'dark' 
      ? '0 1px 3px 0 rgba(0, 0, 0, 0.3)' 
      : '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
    border: `1px solid ${theme === 'dark' ? '#374151' : '#e5e7eb'}`
  }

  const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    border: `1px solid ${theme === 'dark' ? '#4b5563' : '#d1d5db'}`,
    borderRadius: '0.5rem',
    fontSize: '0.875rem',
    outline: 'none',
    boxSizing: 'border-box' as const,
    background: theme === 'dark' ? '#374151' : 'white',
    color: theme === 'dark' ? '#f9fafb' : '#111827'
  }

  const labelStyle = {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: 500,
    color: theme === 'dark' ? '#d1d5db' : '#374151',
    marginBottom: '0.5rem'
  }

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
          Cargando categorías...
        </p>
      </div>
    )
  }

  return (
    <div>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <div>
          <h1 style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            color: theme === 'dark' ? '#f9fafb' : '#111827',
            marginBottom: '0.5rem'
          }}>
            Categorías
          </h1>
          <p style={{
            color: theme === 'dark' ? '#9ca3af' : '#6b7280'
          }}>
            Gestiona las categorías del menú
          </p>
        </div>
        
        <button
          onClick={() => {
            setEditingCategory(null)
            setFormData({ 
              name: '', 
              description: '', 
              display_order: categories.length + 1 
            })
            setShowForm(true)
          }}
          style={{
            padding: '0.75rem 1.5rem',
            background: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            cursor: 'pointer',
            fontSize: '0.875rem',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'background-color 0.2s'
          }}
        >
          <span style={{ fontSize: '1.25rem' }}>+</span>
          Nueva Categoría
        </button>
      </div>

      {/* Formulario */}
      {showForm && (
        <div style={{
          ...cardStyle,
          marginBottom: '2rem',
          border: `2px solid #667eea`
        }}>
          <h2 style={{
            fontSize: '1.25rem',
            fontWeight: 'bold',
            marginBottom: '1.5rem',
            color: theme === 'dark' ? '#f9fafb' : '#111827'
          }}>
            {editingCategory ? 'Editar Categoría' : 'Nueva Categoría'}
          </h2>
          
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={labelStyle}>Nombre *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={inputStyle}
                placeholder="Ej: Platos Principales"
                required
              />
            </div>
            
            <div>
              <label style={labelStyle}>Descripción</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }}
                placeholder="Descripción opcional de la categoría"
                rows={3}
              />
            </div>
            
            <div>
              <label style={labelStyle}>Orden de visualización</label>
              <input
                type="number"
                value={formData.display_order}
                onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) })}
                style={inputStyle}
                min="0"
              />
            </div>
            
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                type="submit"
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  background: '#667eea',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.5rem',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  transition: 'background-color 0.2s'
                }}
              >
                {editingCategory ? 'Actualizar' : 'Crear'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false)
                  setEditingCategory(null)
                }}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  background: theme === 'dark' ? '#374151' : '#e5e7eb',
                  color: theme === 'dark' ? '#f9fafb' : '#374151',
                  border: 'none',
                  borderRadius: '0.5rem',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  transition: 'background-color 0.2s'
                }}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Lista de categorías */}
      <div style={cardStyle}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1rem'
        }}>
          {categories.map((category) => (
            <div key={category.id} style={{
              padding: '1.25rem',
              background: theme === 'dark' ? '#374151' : '#f9fafb',
              borderRadius: '0.5rem',
              border: `1px solid ${theme === 'dark' ? '#4b5563' : '#e5e7eb'}`,
              transition: 'all 0.2s'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '0.75rem'
              }}>
                <div>
                  <h3 style={{
                    fontWeight: 600,
                    fontSize: '1rem',
                    color: theme === 'dark' ? '#f9fafb' : '#111827'
                  }}>
                    {category.name}
                  </h3>
                  {category.description && (
                    <p style={{
                      fontSize: '0.875rem',
                      color: theme === 'dark' ? '#9ca3af' : '#6b7280',
                      marginTop: '0.25rem'
                    }}>
                      {category.description}
                    </p>
                  )}
                </div>
                
                <span style={{
                  padding: '0.25rem 0.5rem',
                  fontSize: '0.75rem',
                  borderRadius: '9999px',
                  background: category.is_active 
                    ? theme === 'dark' ? '#065f46' : '#d1fae5'
                    : theme === 'dark' ? '#991b1b' : '#fee2e2',
                  color: category.is_active 
                    ? theme === 'dark' ? '#6ee7b7' : '#065f46'
                    : theme === 'dark' ? '#fca5a5' : '#991b1b'
                }}>
                  {category.is_active ? 'Activa' : 'Inactiva'}
                </span>
              </div>
              
              <div style={{
                fontSize: '0.875rem',
                color: theme === 'dark' ? '#9ca3af' : '#6b7280',
                marginBottom: '1rem'
              }}>
                Orden: {category.display_order}
              </div>
              
              <div style={{
                display: 'flex',
                gap: '0.5rem'
              }}>
                <button
                  onClick={() => handleEdit(category)}
                  style={{
                    flex: 1,
                    padding: '0.5rem',
                    fontSize: '0.875rem',
                    borderRadius: '0.5rem',
                    border: 'none',
                    cursor: 'pointer',
                    background: theme === 'dark' ? '#4b5563' : '#dbeafe',
                    color: theme === 'dark' ? '#93c5fd' : '#1e40af',
                    transition: 'all 0.2s'
                  }}
                >
                  Editar
                </button>
                
                <button
                  onClick={() => handleToggleActive(category.id, category.is_active)}
                  style={{
                    flex: 1,
                    padding: '0.5rem',
                    fontSize: '0.875rem',
                    borderRadius: '0.5rem',
                    border: 'none',
                    cursor: 'pointer',
                    background: category.is_active 
                      ? theme === 'dark' ? '#78350f' : '#fef3c7'
                      : theme === 'dark' ? '#065f46' : '#d1fae5',
                    color: category.is_active 
                      ? theme === 'dark' ? '#fbbf24' : '#92400e'
                      : theme === 'dark' ? '#6ee7b7' : '#065f46',
                    transition: 'all 0.2s'
                  }}
                >
                  {category.is_active ? 'Desactivar' : 'Activar'}
                </button>
                
                <button
                  onClick={() => handleDeleteClick(category)}
                  style={{
                    flex: 1,
                    padding: '0.5rem',
                    fontSize: '0.875rem',
                    borderRadius: '0.5rem',
                    border: 'none',
                    cursor: 'pointer',
                    background: theme === 'dark' ? '#7f1d1d' : '#fee2e2',
                    color: theme === 'dark' ? '#fca5a5' : '#991b1b',
                    transition: 'all 0.2s'
                  }}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>

        {categories.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '3rem 0',
            color: theme === 'dark' ? '#9ca3af' : '#6b7280'
          }}>
            <p style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
              No hay categorías creadas
            </p>
            <p style={{ fontSize: '0.875rem' }}>
              Haz clic en "Nueva Categoría" para comenzar
            </p>
          </div>
        )}
      </div>

      {/* Modal de confirmación para eliminar */}
      <ConfirmDeleteModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false)
          setCategoryToDelete(null)
        }}
        onConfirm={handleDeleteConfirm}
        itemName={categoryToDelete?.name || ''}
        itemType="categoría"
        message={
          categoryToDelete && (
            <>
              <strong style={{
                color: theme === 'dark' ? '#fca5a5' : '#dc2626'
              }}>
                "{categoryToDelete.name}"
              </strong> será eliminada permanentemente.
              <br />
              Esta acción no se puede deshacer.
            </>
          )
        }
      />
    </div>
  )
}