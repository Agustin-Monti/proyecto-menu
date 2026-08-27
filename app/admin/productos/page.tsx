'use client'

import { useEffect, useState, useRef } from 'react'
import { supabase, MenuItemWithCategory, Category } from '@/lib/supabase'
import { useTheme } from '@/lib/theme-context'
import { useNotification } from '@/lib/notification-context'
import { ConfirmDeleteModal } from '@/components/ConfirmDeleteModal'

export default function ProductosPage() {
  const { theme } = useTheme()
  const { showNotification } = useNotification()
  const [products, setProducts] = useState<MenuItemWithCategory[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<MenuItemWithCategory | null>(null)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [productToDelete, setProductToDelete] = useState<MenuItemWithCategory | null>(null)
  const [uploading, setUploading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category_id: '',
    image_url: '',
    available: true
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      // Cargar productos con la relación a categorías
      const { data: productsData, error: productsError } = await supabase
        .from('menu_items')
        .select(`
          *,
          categories (
            id,
            name
          )
        `)
        .order('created_at', { ascending: false })

      if (productsError) throw productsError

      // Cargar categorías activas
      const { data: categoriesData, error: categoriesError } = await supabase
        .from('categories')
        .select('*')
        .order('display_order', { ascending: true })
        .order('name', { ascending: true })

      if (categoriesError) throw categoriesError

      if (productsData) setProducts(productsData as MenuItemWithCategory[])
      if (categoriesData) setCategories(categoriesData)
    } catch (error) {
      console.error('Error:', error)
      showNotification('Error al cargar datos', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleImageUpload = async (file: File) => {
    setUploading(true)
    try {
      // Validar tipo de archivo
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
      if (!allowedTypes.includes(file.type)) {
        showNotification('Formato de imagen no soportado. Usa JPG, PNG, WEBP o GIF', 'error')
        return null
      }

      // Validar tamaño (máximo 5MB)
      if (file.size > 5 * 1024 * 1024) {
        showNotification('La imagen es demasiado grande. Máximo 5MB', 'error')
        return null
      }

      // Generar nombre único
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
      const filePath = `${fileName}`

      // Subir imagen
      const { error: uploadError } = await supabase.storage
        .from('products')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      // Obtener URL pública
      const { data: { publicUrl } } = supabase.storage
        .from('products')
        .getPublicUrl(filePath)

      return publicUrl
    } catch (error) {
      console.error('Error al subir imagen:', error)
      showNotification('Error al subir imagen', 'error')
      return null
    } finally {
      setUploading(false)
    }
  }

  const handleDeleteOldImage = async (imageUrl: string) => {
    if (!imageUrl) return

    try {
      // Extraer el nombre del archivo de la URL
      const urlParts = imageUrl.split('/')
      const fileName = urlParts[urlParts.length - 1]

      const { error } = await supabase.storage
        .from('products')
        .remove([fileName])

      if (error) {
        console.error('Error al eliminar imagen vieja:', error)
      }
    } catch (error) {
      console.error('Error al eliminar imagen vieja:', error)
    }
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const imageUrl = await handleImageUpload(file)
    if (imageUrl) {
      // Si hay imagen vieja y es edición, eliminarla
      if (editingProduct?.image_url) {
        await handleDeleteOldImage(editingProduct.image_url)
      }
      
      setFormData(prev => ({ ...prev, image_url: imageUrl }))
      showNotification('Imagen subida correctamente', 'success')
    }
  }

  const handleRemoveImage = async () => {
    // Si hay imagen en el formulario y estamos editando, eliminar del storage
    if (formData.image_url && editingProduct?.image_url === formData.image_url) {
      await handleDeleteOldImage(formData.image_url)
    }
    
    setFormData(prev => ({ ...prev, image_url: '' }))
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validar que haya categoría seleccionada
    if (!formData.category_id) {
      showNotification('Debes seleccionar una categoría', 'warning')
      return
    }

    try {
      const productData = {
        name: formData.name,
        description: formData.description || null,
        price: parseFloat(formData.price),
        category_id: parseInt(formData.category_id),
        image_url: formData.image_url || null,
        available: formData.available
      }

      if (editingProduct) {
        // Actualizar producto existente
        const { error } = await supabase
          .from('menu_items')
          .update(productData)
          .eq('id', editingProduct.id)

        if (error) throw error
        showNotification('Producto actualizado correctamente', 'success')
      } else {
        // Crear nuevo producto
        const { error } = await supabase
          .from('menu_items')
          .insert([productData])

        if (error) throw error
        showNotification('Producto creado correctamente', 'success')
      }

      // Limpiar formulario
      resetForm()
      loadData()
    } catch (error: any) {
      console.error('Error:', error)
      showNotification(error.message || 'Error al guardar producto', 'error')
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category_id: '',
      image_url: '',
      available: true
    })
    setEditingProduct(null)
    setShowForm(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleEdit = (product: MenuItemWithCategory) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      description: product.description || '',
      price: product.price.toString(),
      category_id: product.category_id?.toString() || '',
      image_url: product.image_url || '',
      available: product.available || false
    })
    setShowForm(true)
  }

  const handleDeleteClick = (product: MenuItemWithCategory) => {
    setProductToDelete(product)
    setDeleteModalOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if (!productToDelete) return

    try {
      // Eliminar imagen del storage si existe
      if (productToDelete.image_url) {
        await handleDeleteOldImage(productToDelete.image_url)
      }

      // Eliminar producto de la BD
      const { error } = await supabase
        .from('menu_items')
        .delete()
        .eq('id', productToDelete.id)

      if (error) throw error

      showNotification('Producto eliminado correctamente', 'success')
      loadData()
    } catch (error: any) {
      console.error('Error:', error)
      showNotification(error.message || 'Error al eliminar producto', 'error')
      throw error // Para que el modal no se cierre si hay error
    }
  }

  const handleToggleAvailable = async (id: number, available: boolean) => {
    try {
      const { error } = await supabase
        .from('menu_items')
        .update({ available: !available })
        .eq('id', id)

      if (error) throw error

      showNotification(
        available ? 'Producto deshabilitado' : 'Producto habilitado',
        available ? 'info' : 'success'
      )
      loadData()
    } catch (error) {
      console.error('Error:', error)
      showNotification('Error al actualizar producto', 'error')
    }
  }

  // Filtrar productos
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !categoryFilter || product.category_id?.toString() === categoryFilter
    return matchesSearch && matchesCategory
  })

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
          Cargando productos...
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
            Productos
          </h1>
          <p style={{
            color: theme === 'dark' ? '#9ca3af' : '#6b7280'
          }}>
            Gestiona los productos del menú
          </p>
        </div>
        
        <button
          onClick={() => {
            resetForm()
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
          Nuevo Producto
        </button>
      </div>

      {/* Filtros */}
      <div style={{
        ...cardStyle,
        marginBottom: '2rem',
        display: 'flex',
        gap: '1rem',
        flexDirection: 'column'
      }}>
        <div style={{
          display: 'flex',
          gap: '1rem',
          flexDirection: 'row',
          flexWrap: 'wrap'
        }}>
          <input
            type="text"
            placeholder="Buscar producto..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              ...inputStyle,
              flex: 1,
              minWidth: '200px'
            }}
          />
          
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{
              ...inputStyle,
              flex: 1,
              minWidth: '200px'
            }}
          >
            <option value="">Todas las categorías</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Formulario */}
      {showForm && (
        <div style={{
          ...cardStyle,
          marginBottom: '2rem',
          border: '2px solid #667eea'
        }}>
          <h2 style={{
            fontSize: '1.25rem',
            fontWeight: 'bold',
            marginBottom: '1.5rem',
            color: theme === 'dark' ? '#f9fafb' : '#111827'
          }}>
            {editingProduct ? 'Editar Producto' : 'Nuevo Producto'}
          </h2>
          
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1rem'
            }}>
              <div>
                <label style={labelStyle}>Nombre *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={inputStyle}
                  placeholder="Ej: Milanesa Napolitana"
                  required
                />
              </div>
              
              <div>
                <label style={labelStyle}>Precio *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  style={inputStyle}
                  placeholder="2500"
                  required
                />
              </div>
              
              <div>
                <label style={labelStyle}>Categoría *</label>
                <select
                  value={formData.category_id}
                  onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                  style={inputStyle}
                  required
                >
                  <option value="">Seleccionar categoría</option>
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div>
              <label style={labelStyle}>Descripción</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                style={{ ...inputStyle, minHeight: '100px', resize: 'vertical' }}
                placeholder="Descripción del producto"
                rows={3}
              />
            </div>
            
            <div>
              <label style={labelStyle}>Imagen</label>
              <div style={{
                display: 'flex',
                gap: '1rem',
                alignItems: 'center',
                flexWrap: 'wrap'
              }}>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  style={{
                    ...inputStyle,
                    flex: 1,
                    minWidth: '200px'
                  }}
                />
                
                {formData.image_url && (
                  <div style={{
                    position: 'relative',
                    width: '80px',
                    height: '80px',
                    borderRadius: '0.5rem',
                    overflow: 'hidden',
                    flexShrink: 0
                  }}>
                    <img
                      src={formData.image_url}
                      alt="Vista previa"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      style={{
                        position: 'absolute',
                        top: '0.25rem',
                        right: '0.25rem',
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: 'rgba(0,0,0,0.7)',
                        color: 'white',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.75rem'
                      }}
                    >
                      ×
                    </button>
                  </div>
                )}
              </div>
              {uploading && (
                <p style={{
                  fontSize: '0.875rem',
                  color: '#667eea',
                  marginTop: '0.5rem'
                }}>
                  Subiendo imagen...
                </p>
              )}
            </div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <input
                type="checkbox"
                checked={formData.available}
                onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
                style={{
                  width: '20px',
                  height: '20px',
                  cursor: 'pointer'
                }}
              />
              <label style={{
                fontSize: '0.875rem',
                color: theme === 'dark' ? '#f9fafb' : '#111827',
                cursor: 'pointer'
              }}>
                Producto disponible
              </label>
            </div>
            
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                type="submit"
                disabled={uploading}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  background: uploading ? '#9ca3af' : '#667eea',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.5rem',
                  cursor: uploading ? 'not-allowed' : 'pointer',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  transition: 'background-color 0.2s'
                }}
              >
                {editingProduct ? 'Actualizar' : 'Crear'}
              </button>
              <button
                type="button"
                onClick={resetForm}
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

      {/* Lista de productos */}
      <div style={cardStyle}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem'
        }}>
          {filteredProducts.map((product) => (
            <div key={product.id} style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              padding: '1rem',
              background: theme === 'dark' ? '#374151' : '#f9fafb',
              borderRadius: '0.5rem',
              border: `1px solid ${theme === 'dark' ? '#4b5563' : '#e5e7eb'}`,
              transition: 'all 0.2s',
              gap: '1rem'
            }}>
              {/* Imagen del producto (lado izquierdo) */}
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '0.5rem',
                overflow: 'hidden',
                flexShrink: 0,
                background: theme === 'dark' ? '#4b5563' : '#e5e7eb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {product.image_url ? (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                ) : (
                  <span style={{ fontSize: '2rem', opacity: 0.4 }}>🍽️</span>
                )}
              </div>

              {/* Información del producto (centro) */}
              <div style={{
                flex: 1,
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.25rem'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  flexWrap: 'wrap'
                }}>
                  <h3 style={{
                    fontWeight: 600,
                    fontSize: '1rem',
                    color: theme === 'dark' ? '#f9fafb' : '#111827',
                    margin: 0
                  }}>
                    {product.name}
                  </h3>
                  
                  <span style={{
                    padding: '0.25rem 0.5rem',
                    fontSize: '0.75rem',
                    borderRadius: '9999px',
                    background: product.available 
                      ? theme === 'dark' ? '#065f46' : '#d1fae5'
                      : theme === 'dark' ? '#991b1b' : '#fee2e2',
                    color: product.available 
                      ? theme === 'dark' ? '#6ee7b7' : '#065f46'
                      : theme === 'dark' ? '#fca5a5' : '#991b1b',
                    whiteSpace: 'nowrap'
                  }}>
                    {product.available ? 'Disponible' : 'No disponible'}
                  </span>
                </div>
                
                <p style={{
                  fontSize: '0.875rem',
                  color: theme === 'dark' ? '#9ca3af' : '#6b7280',
                  margin: 0
                }}>
                  {product.categories?.name || 'Sin categoría'}
                </p>
                
                {product.description && (
                  <p style={{
                    fontSize: '0.875rem',
                    color: theme === 'dark' ? '#9ca3af' : '#6b7280',
                    margin: 0,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    maxWidth: '100%'
                  }}>
                    {product.description}
                  </p>
                )}
              </div>

              {/* Precio (lado derecho) */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: '0.5rem',
                flexShrink: 0
              }}>
                <span style={{
                  fontSize: '1.25rem',
                  fontWeight: 'bold',
                  color: '#10b981'
                }}>
                  ${product.price.toLocaleString('es-AR')}
                </span>
              </div>

              {/* Acciones (extremo derecho) */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                flexShrink: 0
              }}>
                <button
                  onClick={() => handleEdit(product)}
                  style={{
                    padding: '0.5rem',
                    fontSize: '0.75rem',
                    borderRadius: '0.5rem',
                    border: 'none',
                    cursor: 'pointer',
                    background: theme === 'dark' ? '#4b5563' : '#dbeafe',
                    color: theme === 'dark' ? '#93c5fd' : '#1e40af',
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap'
                  }}
                >
                  Editar
                </button>
                
                <button
                  onClick={() => handleToggleAvailable(product.id, product.available || false)}
                  style={{
                    padding: '0.5rem',
                    fontSize: '0.75rem',
                    borderRadius: '0.5rem',
                    border: 'none',
                    cursor: 'pointer',
                    background: product.available 
                      ? theme === 'dark' ? '#78350f' : '#fef3c7'
                      : theme === 'dark' ? '#065f46' : '#d1fae5',
                    color: product.available 
                      ? theme === 'dark' ? '#fbbf24' : '#92400e'
                      : theme === 'dark' ? '#6ee7b7' : '#065f46',
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {product.available ? 'Deshabilitar' : 'Habilitar'}
                </button>
                
                <button
                  onClick={() => handleDeleteClick(product)}
                  style={{
                    padding: '0.5rem',
                    fontSize: '0.75rem',
                    borderRadius: '0.5rem',
                    border: 'none',
                    cursor: 'pointer',
                    background: theme === 'dark' ? '#7f1d1d' : '#fee2e2',
                    color: theme === 'dark' ? '#fca5a5' : '#991b1b',
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap'
                  }}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '3rem 0',
            color: theme === 'dark' ? '#9ca3af' : '#6b7280'
          }}>
            <p style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
              No hay productos {searchTerm || categoryFilter ? 'que coincidan con la búsqueda' : 'creados'}
            </p>
            <p style={{ fontSize: '0.875rem' }}>
              {searchTerm || categoryFilter 
                ? 'Intenta con otros filtros' 
                : 'Haz clic en "Nuevo Producto" para comenzar'}
            </p>
          </div>
        )}
      </div>

      {/* Modal de confirmación para eliminar */}
      <ConfirmDeleteModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false)
          setProductToDelete(null)
        }}
        onConfirm={handleDeleteConfirm}
        itemName={productToDelete?.name || ''}
        itemType="producto"
      />
    </div>
  )
}