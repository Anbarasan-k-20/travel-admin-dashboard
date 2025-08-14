import React from 'react'
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'
import { motion } from 'framer-motion'

const sample = [{month:'Jan',value:20},{month:'Feb',value:35},{month:'Mar',value:28},{month:'Apr',value:48},{month:'May',value:42},{month:'Jun',value:60}]

export function ChartCard(){ return (
  <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-2xl border p-4 bg-white dark:bg-gray-800 shadow-sm h-64 card-hover">
    <div className="flex items-center justify-between"><h3 className="text-sm font-medium text-gray-600 dark:text-gray-300">Bookings Trend</h3></div>
    <div className="h-52">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={sample}>
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="value" stroke="#7c3aed" fill="url(#g1)" fillOpacity={1} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </motion.div>
)}
