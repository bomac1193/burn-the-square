'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button, Input } from '@/components/ui'
import { signIn } from '@/lib/db'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await signIn(email, password)
      router.push('/projects')
    } catch (err: any) {
      setError(err.message || 'Failed to sign in')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      {/* Background grid */}
      <div className="absolute inset-0 grid-burn opacity-20" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <Link href="/" className="block text-center mb-8">
          <span className="text-2xl font-black uppercase tracking-tighter">
            <span className="fire-text">BURN</span> THE SQUARE
          </span>
        </Link>

        {/* Form Card */}
        <div className="bg-charcoal border border-smoke p-8">
          <h1 className="text-2xl font-black uppercase tracking-tighter text-white mb-2">
            Welcome Back
          </h1>
          <p className="text-ash mb-8">Sign in to your account</p>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-error/10 border border-error text-error px-4 py-3 mb-6 text-sm"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button
              type="submit"
              className="w-full"
              disabled={loading}
            >
              {loading ? 'SIGNING IN...' : 'SIGN IN'}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-ash">
            Don't have an account?{' '}
            <Link href="/signup" className="text-fire hover:underline">
              Sign up
            </Link>
          </div>
        </div>

        {/* Demo hint */}
        <p className="text-center text-ash text-sm mt-6">
          Just exploring?{' '}
          <Link href="/demo" className="text-fire hover:underline">
            Try the demo
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
