'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { useTheme } from '@/lib/theme-context'
import { Sidebar } from '@/components/admin/Sidebar'
import { AdminHeader } from '@/components/admin/AdminHeader'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const { theme } = useTheme()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session) {
        router.replace('/login')
      }
    } catch (error) {
      console.error('Error checking auth:', error)
      router.replace('/login')
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: theme === 'dark' ? '#111827' : '#f3f4f6'
      }}>
        <p style={{ 
          fontSize: '1.125rem', 
          color: theme === 'dark' ? '#9ca3af' : '#6b7280'
        }}>
          Verificando autenticación...
        </p>
      </div>
    )
  }

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: theme === 'dark' ? '#111827' : '#f3f4f6'
    }}>
      <Sidebar />
      
      <div style={{
        flex: 1,
        marginLeft: '250px',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh'
      }}>
        <AdminHeader />
        
        <main style={{
          flex: 1,
          padding: '2rem',
          transition: 'all 0.3s'
        }}>
          {children}
        </main>
      </div>
    </div>
  )
}