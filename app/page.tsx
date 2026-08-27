import { supabase, MenuItemWithCategory, Category } from '@/lib/supabase'
import { HomeHeader } from '@/components/home/HomeHeader'
import { HomeHero } from '@/components/home/HomeHero'
import { HomeMenu } from '@/components/home/HomeMenu'
import { HomeFooter } from '@/components/home/HomeFooter'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const { data: menuItems, error: menuError } = await supabase
    .from('menu_items')
    .select(`
      *,
      categories (
        id,
        name
      )
    `)
    .eq('available', true)
    .order('category_id')
    .order('name')

  const { data: categories, error: categoriesError } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('display_order')

  if (menuError || categoriesError) {
    console.error('Error:', menuError || categoriesError)
    return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#111827',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <p style={{ color: '#ef4444', fontSize: '1.125rem' }}>
          Error al cargar el menú
        </p>
      </div>
    )
  }

  return (
    <main style={{
      minHeight: '100vh',
      backgroundColor: '#111827',
      color: 'white'
    }}>
      <HomeHeader />
      
      {/* Contenido con padding top para compensar header fixed */}
      <div>
        <HomeHero />
        <HomeMenu 
          items={menuItems as MenuItemWithCategory[] || []} 
          categories={categories as Category[] || []} 
        />
        <HomeFooter />
      </div>
    </main>
  )
}