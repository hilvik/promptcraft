'use client'

import Link from 'next/link'
import { Sparkles, Library, Clock, TrendingUp, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { usePathname } from 'next/navigation'

export default function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { href: '/', label: 'Enhance', icon: Sparkles },
    { href: '/dashboard/templates', label: 'Templates', icon: Library },
    { href: '/dashboard/history', label: 'History', icon: Clock },
    { href: '/dashboard/analytics', label: 'Analytics', icon: TrendingUp },
  ]

  return (
    <header className="sticky top-0 z-50 w-full" style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #333' }}>
      <div className="container mx-auto px-4">
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-lg gradient-main flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-semibold hidden sm:block" style={{ color: '#fff' }}>PromptCraft</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href}>
                  <button
                    className="flex items-center space-x-2 h-9 px-3 rounded-md transition-colors"
                    style={{
                      background: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
                      color: isActive ? '#fff' : '#999'
                    }}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-sm">{item.label}</span>
                  </button>
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center space-x-3">
            <div className="hidden sm:flex items-center space-x-2 text-xs">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span style={{ color: '#999' }}>API Connected</span>
            </div>
            
            <button className="px-4 py-1.5 rounded gradient-main text-white text-sm hidden sm:inline-flex">
              Upgrade
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
              style={{ color: '#fff' }}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4" style={{ borderTop: '1px solid #333' }}>
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href}>
                  <button
                    className="w-full flex items-center space-x-2 p-2 rounded"
                    style={{
                      background: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
                      color: isActive ? '#fff' : '#999'
                    }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </header>
  )
}