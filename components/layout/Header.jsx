'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Sparkles, Library, Clock, TrendingUp, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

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
    <header className="sticky top-0 z-50 w-full glass border-b border-white/[0.08]">
      <div className="container mx-auto px-4">
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-lg gradient-main flex items-center justify-center shine">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-semibold text-white hidden sm:block">PromptCraft</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "flex items-center space-x-2 h-9 px-3",
                      isActive 
                        ? "text-white bg-white/10" 
                        : "text-neutral-400 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-sm">{item.label}</span>
                  </Button>
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center space-x-3">
            <div className="hidden sm:flex items-center space-x-2 text-xs">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-neutral-400">API Connected</span>
            </div>
            
            <Button 
              size="sm"
              className="gradient-main text-white hover:opacity-90 hidden sm:inline-flex"
            >
              Upgrade
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/[0.08]">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start",
                      isActive ? "text-white bg-white/10" : "text-neutral-400"
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Button>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </header>
  )
}