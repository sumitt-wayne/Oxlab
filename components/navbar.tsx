'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Shield, LayoutDashboard, FlaskConical, Trophy, User, LogOut, Menu, X, Target } from 'lucide-react'

interface NavbarProps {
  username: string
}

export default function Navbar({ username }: NavbarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const supabase = createClient()
  const [mobileOpen, setMobileOpen] = useState(false)

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/labs', label: 'Labs', icon: FlaskConical },
    { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
    { href: '/submissions', label: 'Submissions', icon: Target },
  ]

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-green-600" />
            <span className="text-lg font-bold text-gray-900">0xLab</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href
              return (
                <Link key={href} href={href}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`gap-2 cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-green-50 text-green-700 hover:bg-green-100 hover:text-green-700'
                        : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </Button>
                </Link>
              )
            })}
          </nav>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center gap-3">
            <Link href={`/profile/${username}`}>
              <Button
                variant="ghost"
                size="sm"
                className={`gap-2 cursor-pointer transition-colors ${
                  pathname === `/profile/${username}`
                    ? 'bg-green-50 text-green-700 hover:bg-green-100 hover:text-green-700'
                    : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                }`}
              >
                <User className="h-4 w-4" />
                <span>{username}</span>
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="gap-2 text-red-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1">
          {navLinks.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href
            return (
              <Link key={href} href={href} onClick={() => setMobileOpen(false)}>
                <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-green-50 text-green-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}>
                  <Icon className="h-4 w-4" />
                  <span className="font-medium text-sm">{label}</span>
                </div>
              </Link>
            )
          })}

          <Link href={`/profile/${username}`} onClick={() => setMobileOpen(false)}>
            <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors ${
              pathname === `/profile/${username}`
                ? 'bg-green-50 text-green-700'
                : 'text-gray-600 hover:bg-gray-50'
            }`}>
              <User className="h-4 w-4" />
              <span className="font-medium text-sm">{username}</span>
            </div>
          </Link>

          <div
            onClick={() => { handleLogout(); setMobileOpen(false) }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span className="font-medium text-sm">Logout</span>
          </div>
        </div>
      )}
    </header>
  )
}
