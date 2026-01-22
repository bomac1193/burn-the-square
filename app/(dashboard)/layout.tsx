'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Sidebar } from '@/components/dashboard/sidebar'
import { supabase } from '@/lib/db'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    // Check if user is authenticated
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()

      if (!session) {
        router.push('/login')
        return
      }

      setUser(session.user)
      setLoading(false)
    }

    checkAuth()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        router.push('/login')
      } else if (session) {
        setUser(session.user)
      }
    })

    return () => subscription.unsubscribe()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-fire animate-pulse" />
          <span className="text-ash">Loading...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      <Sidebar />

      {/* Main content area */}
      <div className="ml-64">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-black/80 backdrop-blur-sm border-b border-smoke">
          <div className="px-8 py-4 flex items-center justify-between">
            <div />

            {/* User menu */}
            <div className="flex items-center gap-4">
              <div className="text-sm text-ash">
                {user?.email}
              </div>
              <button
                onClick={() => supabase.auth.signOut()}
                className="text-sm text-ash hover:text-fire transition-colors"
              >
                Sign out
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
