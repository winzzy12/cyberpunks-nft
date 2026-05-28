'use client'

import { motion } from 'framer-motion'
import { Zap, Shield, Globe, Users, Gift, Target } from 'lucide-react'
import Card from '@/components/ui/Card'
import GradientText from '@/components/ui/GradientText'

const features = [
  { icon: Zap, title: 'Instant Rewards', description: 'Earn $PUNK tokens daily just by holding your CyberPunk NFT.' },
  { icon: Shield, title: 'DAO Access', description: 'Vote on treasury decisions, roadmap, and future developments.' },
  { icon: Globe, title: 'Metaverse Land', description: 'Exclusive CyberPunks metaverse land for all holders.' },
  { icon: Users, title: 'Community Events', description: 'Access to exclusive Discord channels, AMAs, and community events.' },
  { icon: Gift, title: 'Airdrops', description: 'Receive free NFT airdrops, $PUNK tokens, and whitelist spots.' },
  { icon: Target, title: 'P2E Game', description: 'Play-to-earn game with your CyberPunk character and earn rewards.' },
]

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4">
            About
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            More Than Just an <GradientText>NFT</GradientText>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">The Story</h3>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                In the year 2077, the lines between humanity and machine blurred. CyberPunks emerged from the neon-lit streets of Neo Tokyo — rebels, hackers, dreamers who refused to conform.
              </p>
              <p>
                Each CyberPunk is unique, algorithmically generated from over 150 hand-drawn traits. But they&apos;re more than just art. They&apos;re keys to a decentralized future — access to the metaverse, governance rights, and a community of like-minded individuals.
              </p>
              <p>
                The CyberPunks DAO controls a treasury of 5,000 ETH, and every holder has a voice in how it&apos;s used. This isn&apos;t just an NFT project. It&apos;s a movement.
              </p>
            </div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {features.map((feature, i) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.05 }}
                >
                  <Card variant="hover" className="h-full">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 border border-neon-blue/20 flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-neon-blue" />
                    </div>
                    <h4 className="text-sm font-semibold text-white mb-1">{feature.title}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{feature.description}</p>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
