import { z } from 'zod'
import { PartType, ItemType, Condition, StockStatus, Role } from '@prisma/client'

export const categorySchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  description: z.string().optional(),
})

export const phoneModelSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  brand: z.string().min(1, 'Brand is required').max(50),
  categoryId: z.string().min(1, 'Category is required'),
  description: z.string().optional(),
})

export const partSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  description: z.string().optional(),
  partType: z.nativeEnum(PartType),
})

export const stockItemSchema = z.object({
  phoneModelId: z.string().optional(),
  partId: z.string().optional(),
  itemType: z.nativeEnum(ItemType),
  imei: z.string().optional(),
  sku: z.string().optional(),
  quantity: z.number().int().positive().default(1),
  buyingCost: z.number().positive(),
  sellingPrice: z.number().positive(),
  minMarginPercent: z.number().min(0).max(100).default(0),
  minSellingPrice: z.number().positive(),
  condition: z.nativeEnum(Condition).default(Condition.NEW),
  status: z.nativeEnum(StockStatus).default(StockStatus.AVAILABLE),
  notes: z.string().optional(),
}).refine((data) => {
  return (data.itemType === ItemType.PHONE && data.phoneModelId) || 
         (data.itemType === ItemType.PART && data.partId)
}, {
  message: "Phone model is required for phones, part is required for parts",
})

export const userSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  email: z.string().email('Invalid email address'),
  role: z.nativeEnum(Role),
})

export const compatibilitySchema = z.object({
  phoneModelId: z.string().min(1, 'Phone model is required'),
  partId: z.string().min(1, 'Part is required'),
})

export const searchSchema = z.object({
  query: z.string().min(1, 'Search query is required'),
  type: z.enum(['phones', 'parts', 'all']).default('all'),
  limit: z.number().int().positive().max(100).default(20),
  offset: z.number().int().min(0).default(0),
})