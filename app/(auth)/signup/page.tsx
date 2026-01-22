'use client'

import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button, Input } from '@/components/ui'
import { signUp } from '@/lib/db'

type Role = 'developer' | 'artist'

function SignupForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const defaultRole = (searchParams.get('role') as Role) || 'developer'

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<Role>(defaultRole)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await signUp(email, password, name, role)
      setSuccess(true)
    } catch (err: any) {
      setError(err.message || 'Failed to create account')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md text-center"
      >
        <div className="bg-charcoal border border-fire p-8">
          <div className="w-16 h-16 bg-fire text-black flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-2xl font-black uppercase tracking-tighter text-white mb-2">
            Welcome to the Fire
          </h1>
          <p className="text-ash mb-6">
            Check your email to confirm your account, then sign in to get started.
          </p>

          <Link href="/login">
            <Button className="w-full">SIGN IN</Button>
          </Link>
        </div>
      </motion.div>
    )
  }

  return (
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
          Join the Fire
        </h1>
        <p className="text-ash mb-8">Create your account to get started</p>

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
          {/* Role Selection */}
          <div>
            <label className="block text-sm font-medium text-white mb-3 uppercase tracking-wide">
              I am a
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setRole('developer')}
                className={`p-4 border transition-all ${
                  role === 'developer'
                    ? 'border-fire bg-fire/10 text-fire'
                    : 'border-smoke text-ash hover:border-ash'
                }`}
              >
                <div className="text-2xl mb-2">🎮</div>
                <div className="font-bold uppercase text-sm">Developer</div>
                <div className="text-xs mt-1 opacity-70">Building games</div>
              </button>

              <button
                type="button"
                onClick={() => setRole('artist')}
                className={`p-4 border transition-all ${
                  role === 'artist'
                    ? 'border-ember bg-ember/10 text-ember'
                    : 'border-smoke text-ash hover:border-ash'
                }`}
              >
                <div className="text-2xl mb-2">🎵</div>
                <div className="font-bold uppercase text-sm">Artist</div>
                <div className="text-xs mt-1 opacity-70">Making music</div>
              </button>
            </div>
          </div>

          <Input
            label="Name"
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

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

          <p className="text-xs text-ash">
            By signing up, you agree to our{' '}
            <Link href="/terms" className="text-fire hover:underline">Terms</Link>
            {' '}and{' '}
            <Link href="/privacy" className="text-fire hover:underline">Privacy Policy</Link>.
          </p>

          <Button
            type="submit"
            className="w-full"
            disabled={loading}
          >
            {loading ? 'CREATING ACCOUNT...' : 'JOIN THE FIRE'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-ash">
          Already have an account?{' '}
          <Link href="/login" className="text-fire hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

function LoadingFallback() {
  return (
    <div className="relative z-10 w-full max-w-md">
      <div className="bg-charcoal border border-smoke p-8 text-center">
        <div className="flex items-center justify-center gap-3">
          <div className="w-2 h-2 bg-fire animate-pulse" />
          <span className="text-ash">Loading...</span>
        </div>
      </div>
    </div>
  )
}

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6 py-12">
      {/* Background grid */}
      <div className="absolute inset-0 grid-burn opacity-20" />

      <Suspense fallback={<LoadingFallback />}>
        <SignupForm />
      </Suspense>
    </div>
  )
}
