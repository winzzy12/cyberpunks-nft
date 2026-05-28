'use client'

import Team from '@/components/sections/Team'
import { motion } from 'framer-motion'

export default function TeamPage() {
  return (
    <div className="pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Team />
      </motion.div>
    </div>
  )
}
