'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X, Zap, Twitter, MessageCircle, Store, Wallet, ChevronDown, ExternalLink, Copy, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SITE_CONFIG } from '@/lib/constants'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount, useChainId } from 'wagmi'
import { base, polygon, sepolia } from 'wagmi/chains'

const navLinks = [
  { name: 'Mint', href: '/mint' },
  { name: 'Collection', href: '/collection' },
  { name: 'Roadmap', href: '/roadmap' },
  { name: 'About', href: '/about' },
  { name: 'Team', href: '/team' },
  { name: 'FAQ', href: '/faq' },
]

const SUPPORTED_CHAINS = [base, polygon, sepolia]

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const { isConnected, address } = useAccount()
  const chainId = useChainId()

  const currentChain = SUPPORTED_CHAINS.find(chain => chain.id === chainId)

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 bg-dark-950/80 backdrop-blur-2xl border-b border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">{SITE_CONFIG.name}</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1 flex-shrink-0">
              {navLinks.map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap',
                      isActive
                        ? 'text-white bg-white/[0.08]'
                        : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
                    )}
                  >
                    {link.name}
                  </Link>
                )
              })}
            </div>

            {/* Wallet Section - Fixed width to prevent layout shift */}
            <div className="hidden md:flex items-center gap-3 flex-shrink-0">
              {isConnected && address && (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06] min-w-[100px]">
                  <div className="w-2 h-2 rounded-full bg-success-400 animate-pulse flex-shrink-0" />
                  <span className="text-xs text-gray-400 font-medium truncate">
                    {address.slice(0, 6)}...{address.slice(-4)}
                  </span>
                </div>
              )}
              {isConnected && currentChain && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] min-w-[90px]">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex-shrink-0" />
                  <span className="text-xs text-gray-400 truncate">{currentChain.name}</span>
                </div>
              )}
              
              {/* Connect Button with fixed styling to prevent layout shift */}
              <div className="relative min-w-[140px]">
                <style jsx global>{`
                  .wallet-connect-wrapper button {
                    background: linear-gradient(135deg, #00d4ff 0%, #a855f7 100%) !important;
                    color: white !important;
                    font-weight: 600 !important;
                    padding: 0.625rem 1.25rem !important;
                    border-radius: 0.75rem !important;
                    font-size: 0.875rem !important;
                    border: none !important;
                    box-shadow: 0 0 20px rgba(0, 212, 255, 0.25) !important;
                    transition: all 0.3s ease !important;
                    width: 100% !important;
                    height: auto !important;
                    min-height: 40px !important;
                  }
                  .wallet-connect-wrapper button:hover {
                    box-shadow: 0 0 30px rgba(0, 212, 255, 0.4) !important;
                    transform: translateY(-1px) !important;
                  }
                  .wallet-connect-wrapper button:active {
                    transform: translateY(0) !important;
                  }
                  .wallet-connect-wrapper button[disabled] {
                    opacity: 0.5 !important;
                    cursor: not-allowed !important;
                    transform: none !important;
                  }
                `}</style>
                <div className="wallet-connect-wrapper">
                  <ConnectButton />
                </div>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition-colors flex-shrink-0"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-dark-950/95 backdrop-blur-2xl border-b border-white/[0.06] md:hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200',
                      isActive
                        ? 'text-white bg-white/[0.08]'
                        : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
                    )}
                  >
                    {link.name}
                  </Link>
                )
              })}
              
              {/* Wallet Info Mobile */}
              {isConnected && address && (
                <div className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-success-400" />
                    <span className="text-sm text-gray-400">Connected</span>
                  </div>
                  <p className="text-sm text-white font-mono break-all">
                    {address.slice(0, 10)}...{address.slice(-6)}
                  </p>
                  {currentChain && (
                    <div className="flex items-center gap-2 mt-2">
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                      <span className="text-xs text-gray-400">{currentChain.name}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="pt-2">
                <style jsx global>{`
                  .mobile-wallet-connect-wrapper button {
                    background: linear-gradient(135deg, #00d4ff 0%, #a855f7 100%) !important;
                    color: white !important;
                    font-weight: 600 !important;
                    padding: 0.875rem 1.25rem !important;
                    border-radius: 0.75rem !important;
                    font-size: 0.875rem !important;
                    border: none !important;
                    width: 100% !important;
                    height: auto !important;
                    min-height: 44px !important;
                  }
                `}</style>
                <div className="mobile-wallet-connect-wrapper">
                  <ConnectButton />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
