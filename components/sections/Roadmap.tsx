'use client'

import { motion } from 'framer-motion'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import GradientText from '@/components/ui/GradientText'
import { CheckCircle, Circle, Clock, Zap } from 'lucide-react'
import { ROADMAP } from '@/lib/constants'

const statusIcons = {
  completed: <CheckCircle className="w-5 h-5 text-success-400" />,
  active: <Clock className="w-5 h-5 text-neon-blue animate-pulse" />,
  upcoming: <Circle className="w-5 h-5 text-gray-500" />,
}

const statusColors = {
  completed: 'border-success-500/30 bg-success-500/5',
  active: 'border-neon-blue/30 bg-neon-blue/5',
  upcoming: 'border-white/[0.06] bg-white/[0.02]',
}

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Roadmap
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Our <GradientText>Journey</GradientText>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            From genesis mint to metaverse domination — here&apos;s how we&apos;re building the future of CyberPunks.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-neon-blue via-accent-500 to-neon-purple transform sm:-translate-x-1/2" />

          <div className="space-y-8 sm:space-y-12">
            {ROADMAP.map((item, i) => (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex items-center gap-8 sm:gap-12 ${
                  i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 sm:left-1/2 w-4 h-4 rounded-full bg-dark-950 border-2 border-brand-500 transform -translate-x-1/2 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-brand-500" />
                </div>

                {/* Content */}
                <div className={`flex-1 ml-12 sm:ml-0 ${i % 2 === 0 ? 'sm:text-right sm:pr-12' : 'sm:text-left sm:pl-12'}`}>
                  <Card className={statusColors[item.status as keyof typeof statusColors]}>
                    <div className="flex items-center gap-2 mb-2">
                      {statusIcons[item.status as keyof typeof statusIcons]}
                      <Badge variant={item.status === 'completed' ? 'success' : item.status === 'active' ? 'info' : 'default'}>
                        {item.phase}
                      </Badge>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-400">{item.description}</p>
                  </Card>
                </div>

                {/* Empty Space */}
                <div className="hidden sm:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
