'use client'

import FAQSection from '@/components/sections/FAQ'
import { motion } from 'framer-motion'

export default function FAQPage() {
  return (
    <div className="pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <FAQSection />
      </motion.div>
    </div>
  )
}
