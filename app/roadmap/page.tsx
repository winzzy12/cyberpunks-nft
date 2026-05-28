'use client'

import Roadmap from '@/components/sections/Roadmap'
import { motion } from 'framer-motion'

export default function RoadmapPage() {
  return (
    <div className="pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Roadmap />
      </motion.div>
    </div>
  )
}
