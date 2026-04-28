'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface AuthGateModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: (user: any) => void
  prefillName?: string
  prefillPhone?: string
}

export default function AuthGateModal({ isOpen, onClose, onSuccess, prefillName = '', prefillPhone = '' }: AuthGateModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState(prefillName)
  const [phone, setPhone] = useState(prefillPhone)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAuth = async () => {
    setError('')
    if (!email || !password) { setError('Please enter email and password'); return }
    setLoading(true)
    try {
      if (mode === 'login') {
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
        if (authError) { setError(authError.message); return }
      } else {
        const { data, error: authError } = await supabase.auth.signUp({
          email, password,
          options: { data: { full_name: name || email.split('@')[0] } }
        })
        if (authError) { setError(authError.message); return }
        if (data.user) {
          await supabase.from('profiles').insert([{
            id: data.user.id,
            name: name || email.split('@')[0],
            email
          }]).then(() => {})
        }
      }
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setError('')
        onSuccess(user)
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden"
          >
            <div className="bg-gradient-to-r from-[#C15F3C] to-[#A94E30] px-8 py-6 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-white">
                  {mode === 'login' ? 'Sign In to Continue' : 'Create Account'}
                </h3>
                <p className="text-white/80 text-xs mt-1">
                  {mode === 'login' ? 'Login to proceed with your payment' : 'Create an account to track your application'}
                </p>
              </div>
              <button onClick={() => { onClose(); setError('') }} className="text-white/60 hover:text-white transition">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8 space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
                  {error}
                </div>
              )}

              {mode === 'signup' && (
                <input type="text" placeholder="Full Name" value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full border border-[#E5E2DA] rounded-lg px-4 py-3 text-sm text-[#2F2E2B] focus:ring-1 focus:ring-[#C15F3C] outline-none" />
              )}
              {mode === 'signup' && (
                <input type="tel" placeholder="Phone Number" value={phone}
                  onChange={e => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                  maxLength={10}
                  className="w-full border border-[#E5E2DA] rounded-lg px-4 py-3 text-sm text-[#2F2E2B] focus:ring-1 focus:ring-[#C15F3C] outline-none" />
              )}
              <input type="email" placeholder="Email Address" value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full border border-[#E5E2DA] rounded-lg px-4 py-3 text-sm text-[#2F2E2B] focus:ring-1 focus:ring-[#C15F3C] outline-none" />
              <input type="password" placeholder="Password" value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAuth()}
                className="w-full border border-[#E5E2DA] rounded-lg px-4 py-3 text-sm text-[#2F2E2B] focus:ring-1 focus:ring-[#C15F3C] outline-none" />

              <button onClick={handleAuth} disabled={loading}
                className="w-full bg-[#C15F3C] text-white font-semibold py-3 rounded-xl text-sm hover:bg-[#A94E30] transition disabled:opacity-60">
                {loading ? 'Please wait...' : mode === 'login' ? 'Sign In & Continue →' : 'Create Account & Continue →'}
              </button>

              <p className="text-center text-sm text-[#6F6B63]">
                {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                <button onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError('') }}
                  className="text-[#C15F3C] font-medium hover:underline">
                  {mode === 'login' ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
