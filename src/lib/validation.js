import { z } from 'zod'
export const TripSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(3, 'Name must be at least 3 characters'),
  location: z.string().min(2, 'Location is required'),
  startDate: z.string().refine(v => !Number.isNaN(Date.parse(v)), 'Invalid start date'),
  endDate: z.string().refine(v => !Number.isNaN(Date.parse(v)), 'Invalid end date'),
  price: z.number().min(0, 'Price must be >= 0'),
  capacity: z.number().int().min(1, 'Capacity must be >= 1'),
  image: z.string().url('Image must be a URL').optional().or(z.literal('')),
  description: z.string().max(500).optional().or(z.literal(''))
}).refine((data) => new Date(data.endDate).getTime() >= new Date(data.startDate).getTime(), {
  message: 'End date must be after start date',
  path: ['endDate']
})
