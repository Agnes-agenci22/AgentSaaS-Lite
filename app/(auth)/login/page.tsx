'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Bot, Loader2 } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const supabase = createClient()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError(error.message)
    setLoading(false)
  }

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) setError(error.message)
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center mb-6">
          <div className="h-12 w-12 rounded-xl bg-emerald-600 flex items-center justify-center">
            <Bot className="h-6 w-6 text-white" />
          </div>
        </div>
        <h1 className="text-xl font-bold text-center mb-1">AgentSaaS Lite</h1>
        <p className="text-sm text-gray-500 text-center mb-6">Free version · No RAG · No Stripe</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email" value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-lg border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="you@example.com"
          />
          <input
            type="password" value={password}
            onChange={(e) => setPassword(e.target.value)}
            required minLength={6}
            className="w-full rounded-lg border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Password"
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit" disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-emerald-600 text-white py-2.5 text-sm font-medium hover:bg-emerald-700 disabled:opacity-50 transition"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Sign In
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-500">
          No account?{' '}
          <button onClick={handleSignup} className="text-emerald-600 hover:underline font-medium">
            Sign Up
          </button>
        </p>

        <div className="mt-8 p-4 rounded-lg bg-amber-50 border border-amber-200">
          <p className="text-xs text-amber-800 font-medium mb-1">Upgrade available</p>
          <p className="text-xs text-amber-700">
            The <strong>paid version</strong> adds document RAG, Stripe billing, and multi-tenant workspaces.
            <a
              href="https://github.com/Agnes-agenci22/AgentSaaS"
              className="block mt-2 text-amber-900 underline text-xs font-medium"
            >
              View paid features on GitHub →
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
