import React from 'react'
import CountUp from 'react-countup'
import { motion } from 'framer-motion'

export function KPICard({ title, value, subtext }){
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="rounded-2xl border p-4 bg-white dark:bg-gray-800 shadow-sm card-hover">
      <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
      <p className="mt-2 text-2xl font-semibold">
        <CountUp end={Number(value)} duration={1.2} separator="," />
      </p>
      {subtext && <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{subtext}</p>}
    </motion.div>
  )
}
