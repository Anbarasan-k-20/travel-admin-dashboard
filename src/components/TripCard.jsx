import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export function TripCard({ trip }){
  return (
    <motion.article whileHover={{ scale: 1.02 }} className="rounded-2xl overflow-hidden border shadow-sm bg-white dark:bg-gray-800 card-hover">
      <Link to={`/trips/${trip.id}`} className="block relative">
        <img loading="lazy" src={trip.image} alt={trip.name} className="w-full h-44 object-cover" />
        <div className="absolute left-3 bottom-3 bg-black/50 text-white px-3 py-1 rounded-full text-sm">{trip.location}</div>
      </Link>
      <div className="p-3">
        <h3 className="font-semibold">{trip.name}</h3>
        <p className="text-sm text-gray-500 mt-1">{trip.startDate} → {trip.endDate}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm font-medium">${trip.price}</div>
          <Link className="text-xs px-3 py-1 rounded-full border" to={`/trips/${trip.id}`}>View</Link>
        </div>
      </div>
    </motion.article>
  )
}
