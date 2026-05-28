'use client'

import { motion } from 'framer-motion'
import Card from '@/components/ui/Card'
import { Twitter, MessageCircle } from 'lucide-react'
import GradientText from '@/components/ui/GradientText'
import { TEAM, SITE_CONFIG } from '@/lib/constants'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Team() {
  return (
    <section id="team" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Team
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Meet the <GradientText>Builders</GradientText>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A team of artists, developers, and community builders dedicated to creating the future of NFTs.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {TEAM.map((member) => (
            <motion.div key={member.name} variants={itemVariants}>
              <Card variant="hover" className="text-center group">
                {/* Avatar */}
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                  <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-dark-700 to-dark-800 flex items-center justify-center text-4xl border-2 border-white/[0.1]">
                    👤
                  </div>
                </div>

                {/* Info */}
                <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{member.role}</p>

                {/* Social Links */}
                <div className="flex items-center justify-center gap-3">
                  <a
                    href={`https://twitter.com/${member.twitter}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-gray-400 hover:text-neon-blue hover:bg-white/[0.06] transition-all"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a
                    href={SITE_CONFIG.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-gray-400 hover:text-neon-purple hover:bg-white/[0.06] transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
