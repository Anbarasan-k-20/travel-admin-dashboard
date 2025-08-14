import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { TripSchema } from '../lib/validation'
import { useNavigate, useParams } from 'react-router-dom'
import trips from '../data/trips.json'
import { toast } from 'sonner'

export default function TripForm(){
  const { id } = useParams()
  const editing = Boolean(id)
  const navigate = useNavigate()
  const defaults = editing ? trips.find(t => String(t.id) === String(id)) : undefined
  const { register, handleSubmit, formState: { errors }, setValue } = useForm({
    resolver: zodResolver(TripSchema),
    defaultValues: defaults || { name:'', location:'', startDate:'', endDate:'', price:0, capacity:1, image:'', description:'' }
  })

  React.useEffect(()=>{ if(defaults){ Object.keys(defaults).forEach(k => setValue(k, defaults[k])) } }, [defaults, setValue])

  const onSubmit = handleSubmit(async (data) => {
    await new Promise(r=>setTimeout(r,400))
    toast.success(editing ? 'Trip updated!' : 'Trip created!')
    navigate('/trips')
  })

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-2xl">
      <h1 className="text-2xl font-semibold">{editing ? 'Edit Trip' : 'Add Trip'}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label className="block text-sm mb-1">Name</label><input className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700" {...register('name')} aria-invalid={!!errors.name} />{errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}</div>
        <div><label className="block text-sm mb-1">Location</label><input className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700" {...register('location')} aria-invalid={!!errors.location} />{errors.location && <p className="text-xs text-red-600 mt-1">{errors.location.message}</p>}</div>
        <div><label className="block text-sm mb-1">Start Date</label><input type="date" className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700" {...register('startDate')} aria-invalid={!!errors.startDate} />{errors.startDate && <p className="text-xs text-red-600 mt-1">{errors.startDate.message}</p>}</div>
        <div><label className="block text-sm mb-1">End Date</label><input type="date" className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700" {...register('endDate')} aria-invalid={!!errors.endDate} />{errors.endDate && <p className="text-xs text-red-600 mt-1">{errors.endDate.message}</p>}</div>
        <div><label className="block text-sm mb-1">Price (USD)</label><input type="number" className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700" {...register('price', { valueAsNumber:true })} aria-invalid={!!errors.price} />{errors.price && <p className="text-xs text-red-600 mt-1">{errors.price.message}</p>}</div>
        <div><label className="block text-sm mb-1">Capacity</label><input type="number" className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700" {...register('capacity', { valueAsNumber:true })} aria-invalid={!!errors.capacity} />{errors.capacity && <p className="text-xs text-red-600 mt-1">{errors.capacity.message}</p>}</div>
        <div className="md:col-span-2"><label className="block text-sm mb-1">Image URL</label><input className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700" {...register('image')} aria-invalid={!!errors.image} />{errors.image && <p className="text-xs text-red-600 mt-1">{errors.image.message}</p>}</div>
        <div className="md:col-span-2"><label className="block text-sm mb-1">Description</label><textarea className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700" rows={4} {...register('description')} aria-invalid={!!errors.description} />{errors.description && <p className="text-xs text-red-600 mt-1">{errors.description.message}</p>}</div>
      </div>
      <div className="flex gap-2"><button type="submit" className="px-4 py-2 rounded-xl border">Save</button></div>
    </form>
  )
}
