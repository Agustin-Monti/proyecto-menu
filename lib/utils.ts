import { MenuItemWithCategory } from './supabase'

export function groupMenuItemsByCategory(items: MenuItemWithCategory[]): Record<string, MenuItemWithCategory[]> {
  return items.reduce((acc, item) => {
    const categoryName = item.categories?.name || 'Sin categoría'
    if (!acc[categoryName]) {
      acc[categoryName] = []
    }
    acc[categoryName].push(item)
    return acc
  }, {} as Record<string, MenuItemWithCategory[]>)
}