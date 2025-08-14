import React from 'react'
import { useParams, Link } from 'react-router-dom'
import trips from '../data/trips.json'
export default function TripDetails(){
  const { id } = useParams()
  const trip = trips.find(t => String(t.id) === String(id))
  if (!trip) return (<div className="space-y-3"><h1 className="text-2xl font-semibold">Trip not found</h1><Link className="underline" to="/trips">Back to Trips</Link></div>)
  return (
    <article className="space-y-4">
      <header className="rounded-2xl overflow-hidden">
        <img src={trip.image} alt={`${trip.name} hero`} className="w-full h-56 object-cover" />
        <div className="p-4 bg-gradient-to-r from-white/60 to-transparent dark:from-gray-800/60 rounded-b-md">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold">{trip.name}</h1>
            <Link to={`/trips/${trip.id}/edit`} className="px-3 py-2 rounded-xl border">Edit</Link>
          </div>
          <p className="text-gray-500 mt-1">{trip.location} • {trip.startDate} → {trip.endDate}</p>
        </div>
      </header>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border p-4 bg-white dark:bg-gray-800 shadow-sm md:col-span-2">
          <h2 className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">Overview</h2>
          <p>{trip.description || 'No description available.'}</p>
        </div>
        <div className="rounded-2xl border p-4 bg-white dark:bg-gray-800 shadow-sm">
          <h2 className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">Meta</h2>
          <ul className="space-y-1 text-sm">
            <li><strong>Price:</strong> ${trip.price}</li>
            <li><strong>Capacity:</strong> {trip.capacity}</li>
            <li><strong>ID:</strong> {trip.id}</li>
          </ul>
        </div>
      </section>
    </article>
  )
}
