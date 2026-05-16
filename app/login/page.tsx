'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { Eye, EyeOff, CheckCircle2, Building2, Landmark, ShieldCheck, FileCheck, Globe2 } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      alert("Please enter email and password")
      return
    }

    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        alert(error.message)
        return
      }

      router.push('/')
    } catch (err: any) {
      alert(`An unexpected error occurred: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  const ministryIcons = [
    { name: "Ministry of Commerce", icon: <Building2 className="w-8 h-8" /> },
    { name: "Ministry of Finance", icon: <Landmark className="w-8 h-8" /> },
    { name: "Ministry of MSME", icon: <ShieldCheck className="w-8 h-8" /> },
    { name: "Ministry of Corporate Affairs", icon: <FileCheck className="w-8 h-8" /> },
    { name: "Ministry of Agriculture", icon: <Globe2 className="w-8 h-8" /> },
    { name: "Ministry of Health", icon: <CheckCircle2 className="w-8 h-8" /> },
  ]

  return (
    <main className="min-h-screen bg-white flex flex-col md:flex-row overflow-hidden font-sora">
      
      {/* Left Panel - Login Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-12 relative">
        <div className="absolute top-8 left-8 md:left-12">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#C15F3C] rounded-xl flex items-center justify-center text-white font-bold text-xl">D</div>
            <span className="text-xl font-bold text-[#2F2E2B] tracking-tight">DoStartup</span>
          </Link>
        </div>

        <div className="max-w-md w-full mx-auto">
          <div className="mb-10">
            <h1 className="text-4xl font-bold text-[#2F2E2B] mb-3">Sign In</h1>
            <p className="text-[#6F6B63] text-lg">To access your dashboard and apply for approvals.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-[#2F2E2B] mb-2 uppercase tracking-wider">Email Address</label>
              <input
                type="email"
                required
                className="w-full px-5 py-4 bg-[#F4F3EE] border border-[#E5E2DA] rounded-xl focus:ring-2 focus:ring-[#C15F3C] focus:border-transparent outline-none transition-all text-[#2F2E2B]"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-[#2F2E2B] mb-2 uppercase tracking-wider">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  className="w-full px-5 py-4 bg-[#F4F3EE] border border-[#E5E2DA] rounded-xl focus:ring-2 focus:ring-[#C15F3C] focus:border-transparent outline-none transition-all text-[#2F2E2B]"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6F6B63] hover:text-[#C15F3C] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-5 h-5 rounded border-[#E5E2DA] text-[#C15F3C] focus:ring-[#C15F3C] accent-[#C15F3C]" />
                <span className="text-sm text-[#6F6B63] group-hover:text-[#2F2E2B] transition-colors">Remember me</span>
              </label>
              <Link href="/forgot-password" title="Forgot Password?" className="text-sm font-bold text-[#C15F3C] hover:underline transition-all">Forgot Password?</Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#C15F3C] to-[#A94E30] text-white font-bold py-4 rounded-xl shadow-lg shadow-[#C15F3C]/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? "SIGNING IN..." : "SIGN IN"}
            </button>
          </form>

          <div className="mt-12 text-center">
            <p className="text-[#6F6B63]">
              Don't have an account?{' '}
              <Link href="/signup" className="text-[#C15F3C] font-bold hover:underline">Sign Up Now</Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel - Info Section */}
      <div className="hidden md:flex w-1/2 bg-[#2F2E2B] relative items-center justify-center p-12 lg:p-24 overflow-hidden">
        {/* Abstract Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 0 L100 0 L100 100 L0 100 Z" fill="none" stroke="white" strokeWidth="0.1" />
            <circle cx="50" cy="50" r="40" fill="none" stroke="white" strokeWidth="0.05" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="white" strokeWidth="0.05" />
            <path d="M10 10 L90 90 M90 10 L10 90" stroke="white" strokeWidth="0.05" />
          </svg>
        </div>

        <div className="relative z-10 max-w-lg">
          <div className="mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              We have <br />
              <span className="text-[#C15F3C]">32 Ministries</span> — <span className="text-[#A3E635]">34 States</span>
            </h2>
            <div className="w-20 h-1.5 bg-[#C15F3C] rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 gap-6 lg:gap-8">
            {ministryIcons.map((item, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl group hover:bg-white/10 transition-all">
                <div className="text-[#C15F3C] mb-4 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h4 className="text-white font-bold text-sm lg:text-base leading-snug">{item.name}</h4>
              </div>
            ))}
          </div>

          <div className="mt-12 flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
            <div className="w-12 h-12 bg-[#C15F3C] rounded-full flex items-center justify-center text-white">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">Secured by DoStartup</p>
              <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Government Grade Encryption</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
