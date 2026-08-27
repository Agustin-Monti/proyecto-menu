'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

interface AddItemFormProps {
  onItemAdded: () => void
}

export function AddItemForm({ onItemAdded }: AddItemFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image_url: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { error } = await supabase
        .from('menu_items')
        .insert([{
          name: formData.name,
          description: formData.description || null,
          price: parseFloat(formData.price),
          category: formData.category,
          image_url: formData.image_url || null,
          available: true
        }])

      if (error) throw error

      // Limpiar formulario
      setFormData({
        name: '',
        description: '',
        price: '',
        category: '',
        image_url: ''
      })
      
      onItemAdded()
      alert('Item agregado correctamente')
    } catch (error: any) {
      console.error('Error:', error)
      setError(error.message || 'Error al agregar item')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '0.5rem',
    fontSize: '0.875rem',
    outline: 'none',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box' as const
  }

  const labelStyle = {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: 500,
    color: '#374151',
    marginBottom: '0.5rem'
  }

  return (
    <div style={{
      background: 'white',
      borderRadius: '0.75rem',
      padding: '1.5rem',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      position: 'sticky',
      top: '5rem'
    }}>
      <h2 style={{ 
        fontSize: '1.25rem', 
        fontWeight: 'bold', 
        color: '#1f2937',
        marginBottom: '1.5rem'
      }}>
        Agregar Nuevo Item
      </h2>

      {error && (
        <div style={{
          background: '#fee2e2',
          color: '#dc2626',
          padding: '0.75rem',
          borderRadius: '0.5rem',
          marginBottom: '1rem',
          fontSize: '0.875rem'
        }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <label style={labelStyle}>Nombre *</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Ej: Milanesa Napolitana"
            style={inputStyle}
            required
          />
        </div>
        
        <div>
          <label style={labelStyle}>Descripción</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Ej: Con papas fritas"
            style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }}
            rows={3}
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
            placeholder="2500"
            style={inputStyle}
            required
          />
        </div>
        
        <div>
          <label style={labelStyle}>Categoría *</label>
          <input
            type="text"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            placeholder="Ej: Platos Principales"
            style={inputStyle}
            required
          />
        </div>
        
        <div>
          <label style={labelStyle}>URL de imagen (opcional)</label>
          <input
            type="url"
            value={formData.image_url}
            onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
            placeholder="https://ejemplo.com/imagen.jpg"
            style={inputStyle}
          />
        </div>
        
        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '0.75rem',
            background: loading ? '#9ca3af' : '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            fontSize: '1rem',
            fontWeight: 500,
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'background-color 0.2s'
          }}
        >
          {loading ? 'Agregando...' : 'Agregar Item'}
        </button>
      </form>
    </div>
  )
}