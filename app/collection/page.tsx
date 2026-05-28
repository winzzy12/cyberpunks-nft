'use client'

import Collection from '@/components/sections/Collection'
import { motion } from 'framer-motion'

export default function CollectionPage() {
  return (
    <div className="pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Collection />
      </motion.div>
    </div>
  )
}
