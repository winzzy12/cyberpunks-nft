'use client'

import Link from 'next/link'
import { Zap, Twitter, MessageCircle, Store } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">{SITE_CONFIG.name}</span>
            </Link>
            <p className="text-sm text-gray-500 mb-4 max-w-xs">
              {SITE_CONFIG.description}
            </p>
            <div className="flex items-center gap-3">
              <a href={`https://twitter.com/${SITE_CONFIG.twitter}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-gray-500 hover:text-neon-blue hover:bg-white/[0.06] transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href={SITE_CONFIG.discord} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-gray-500 hover:text-neon-purple hover:bg-white/[0.06] transition-all">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href={`https://${SITE_CONFIG.opensea}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-gray-500 hover:text-white hover:bg-white/[0.06] transition-all">
                <Store className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {['Mint', 'Collection', 'Roadmap', 'About'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase()}`} className="text-sm text-gray-500 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-3">
              {['Documentation', 'Smart Contract', 'Brand Kit', 'FAQ'].map((item) => (
                <li key={item}>
                  <Link href="/faq" className="text-sm text-gray-500 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              {['Terms of Service', 'Privacy Policy', 'Cookie Policy'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-gray-500 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">
            &copy; 2026 {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            Built on Ethereum
          </p>
        </div>
      </div>
    </footer>
  )
}
