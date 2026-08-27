import { MenuItemWithCategory } from '@/lib/supabase'
import { MenuCard } from './MenuCard'

interface CategorySectionProps {
  category: string
  items: MenuItemWithCategory[]
}

export function CategorySection({ category, items }: CategorySectionProps) {
  return (
    <section style={{
      marginBottom: '2.5rem'
    }}>
      {/* Título de la categoría */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        marginBottom: '1.5rem'
      }}>
        <h2 style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: '#1f2937',
          margin: 0
        }}>
          {category}
        </h2>
        
        <div style={{
          flex: 1,
          height: '2px',
          background: 'linear-gradient(to right, #d1d5db, transparent)'
        }}></div>
        
        <span style={{
          fontSize: '0.875rem',
          color: '#6b7280',
          fontWeight: 500
        }}>
          {items.length} {items.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      {/* Grid de items horizontales */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
        gap: '1rem'
      }}>
        {items.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}