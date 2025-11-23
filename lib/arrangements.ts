import { z } from "zod"

const numericPrice = z.preprocess((value) => {
  if (typeof value === "number") {
    return value
  }

  if (typeof value === "string") {
    const trimmed = value.trim()
    if (trimmed === "") {
      return undefined
    }

    const parsed = Number(trimmed)
    if (Number.isFinite(parsed)) {
      return parsed
    }
  }

  return value
}, z.number().min(0, "Price must be a positive number"))

export const arrangementIdSchema = z.string().min(1, "Invalid arrangement id or slug")

export const arrangementInsertSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().max(5000).optional(),
  price: numericPrice,
  mainImageUrl: z.string().url().optional(),
  featured: z.boolean().optional(),
  tags: z.array(z.string().min(1)).max(20).optional(),
})

export const arrangementUpdateSchema = arrangementInsertSchema
  .partial()
  .refine((values) => Object.keys(values).length > 0, { message: "At least one field is required" })

export type ArrangementInsertInput = z.infer<typeof arrangementInsertSchema>
export type ArrangementUpdateInput = z.infer<typeof arrangementUpdateSchema>

export function mapInsertPayload(input: ArrangementInsertInput) {
  return {
    name: input.name,
    description: input.description ?? null,
    price: input.price,
    main_image_url: input.mainImageUrl ?? null,
    featured: input.featured ?? false,
    tags: input.tags ?? [],
  }
}

export function mapUpdatePayload(input: ArrangementUpdateInput) {
  const updates: Record<string, unknown> = {}

  if (input.name !== undefined) updates.name = input.name
  if (input.description !== undefined) updates.description = input.description
  if (input.price !== undefined) updates.price = input.price
  if (input.mainImageUrl !== undefined) updates.main_image_url = input.mainImageUrl
  if (input.featured !== undefined) updates.featured = input.featured
  if (input.tags !== undefined) updates.tags = input.tags

  if (Object.keys(updates).length > 0) {
    updates.updated_at = new Date().toISOString()
  }

  return updates
}
