'use client'

import About from '@/components/sections/About'
import { motion } from 'framer-motion'

export default function AboutPage() {
  return (
    <div className="pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <About />
      </motion.div>
    </div>
  )
}
