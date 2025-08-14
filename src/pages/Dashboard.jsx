import React from 'react'
import trips from '../data/trips.json'
import { KPICard } from '../components/KPICard'
import { ChartCard } from '../components/ChartCard'
import { TripCard } from '../components/TripCard'

export default function Dashboard(){
  const totalTrips = trips.length
  const avgPrice = Math.round(trips.reduce((s,t)=>s+(t.price||0),0)/Math.max(1,trips.length))
  const capacity = trips.reduce((s,t)=>s+(t.capacity||0),0)
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div className="text-sm text-gray-500">Welcome back — build something awesome ✨</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPICard title="Total Trips" value={totalTrips} subtext="Published" />
        <KPICard title="Avg Price" value={avgPrice} subtext="per person" />
        <KPICard title="Total Capacity" value={capacity} subtext="seats available" />
      </div>

      <ChartCard />

      <section>
        <h2 className="text-lg font-semibold mb-3">Featured Trips</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {trips.map(t=> <TripCard key={t.id} trip={t} />)}
        </div>
      </section>
    </div>
  )
}
