'use client'

import { motion } from 'framer-motion'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import GradientText from '@/components/ui/GradientText'
import Button from '@/components/ui/Button'
import { NFTS } from '@/lib/constants'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Collection() {
  return (
    <section id="collection" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-neon-purple/10 border border-neon-purple/20 text-neon-purple text-xs font-semibold uppercase tracking-wider mb-4">
            Collection
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Explore the <GradientText>Collection</GradientText>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            10,000 unique CyberPunks with varying rarities. Each NFT is algorithmically generated with over 150 traits.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6"
        >
          {NFTS.map((nft) => (
            <motion.div key={nft.id} variants={itemVariants}>
              <Card variant="hover" className="group cursor-pointer">
                <div className="aspect-square rounded-xl overflow-hidden mb-4 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-dark-800 to-dark-900 flex items-center justify-center">
                    {/* Placeholder NFT Image */}
                    <div className="w-full h-full bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center">
                      <span className="text-6xl">🤖</span>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white">{nft.name}</h3>
                    <Badge variant={nft.rarity.toLowerCase() as any} size="sm">
                      {nft.rarity}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>#{String(nft.id).padStart(4, '0')}</span>
                    <span className="text-white font-medium">0.05 ETH</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button variant="secondary" size="lg">
            View All on OpenSea
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
