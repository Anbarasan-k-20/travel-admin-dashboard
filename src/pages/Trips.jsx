import React from 'react'
import tripsData from '../data/trips.json'
import { DataTable } from '../components/DataTable'
import { Link } from 'react-router-dom'
import { TripCard } from '../components/TripCard'

export default function Trips(){
  const columns = [
    { key: 'name', header: 'Name', sortable: true, render: (t) => <Link className="underline" to={`/trips/${t.id}`}>{t.name}</Link> },
    { key: 'location', header: 'Location', sortable: true },
    { key: 'startDate', header: 'Start', sortable: true },
    { key: 'endDate', header: 'End', sortable: true },
    { key: 'price', header: 'Price', sortable: true },
    { key: 'capacity', header: 'Capacity', sortable: true },
    { key: 'id', header: 'Actions', render: (t) => (<div className="flex gap-2"><Link className="px-2 py-1 rounded-lg border" to={`/trips/${t.id}/edit`}>Edit</Link></div>) }
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Trips</h1>
        <Link className="px-3 py-2 rounded-xl border" to="/trips/new">Add Trip</Link>
      </div>

      <div className="flex flex-wrap gap-2 mb-2">
        <span className="px-2 py-1 rounded-full bg-gradient-to-r from-brand-1 to-brand-2 text-white text-xs">All</span>
        <span className="px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-xs">Asia</span>
        <span className="px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-xs">Europe</span>
      </div>

      <DataTable data={tripsData} columns={columns} searchableKeys={['name','location']} pageSize={5} />

      <h2 className="text-lg font-semibold mt-6">Grid View</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-3">
        {tripsData.map(t => <TripCard key={t.id} trip={t} />)}
      </div>
    </div>
  )
}
