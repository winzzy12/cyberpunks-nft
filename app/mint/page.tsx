'use client'

import MintSection from '@/components/sections/MintSection'
import { motion } from 'framer-motion'

export default function MintPage() {
  return (
    <div className="pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <MintSection />
      </motion.div>
    </div>
  )
}
