import { z } from "zod";
import { ZodValidation } from "./global-validation";

/**
 * Define allowed MongoDB sort orders
 */
const SortOrderSchema = z.union([
  z.literal(1),
  z.literal(-1),
  z.literal("asc"),
  z.literal("desc"),
]);

/**
 * Define MongoDB query schema (fields + operators) using lazy evaluation to avoid circular dependency
 */
const MongoQuerySchema: z.ZodType<Record<string, any>> = z.lazy(() =>
  z.record(z.union([z.any(), MongoOperatorsSchema]))
);

/**
 * Define allowed MongoDB query operators
 */
const MongoOperatorsSchema = z.object({
  $eq: z.any().optional(),
  $ne: z.any().optional(),
  $gt: z.any().optional(),
  $gte: z.any().optional(),
  $lt: z.any().optional(),
  $lte: z.any().optional(),
  $in: z.array(z.any()).optional(),
  $nin: z.array(z.any()).optional(),
  $exists: z.boolean().optional(),
  $regex: z.string().optional(),
  $and: z.array(MongoQuerySchema).optional(),
  $or: z.array(MongoQuerySchema).optional(),
  $not: MongoQuerySchema.optional(),
  $nor: z.array(MongoQuerySchema).optional(),
});

/**
 * Define the filter schema using MongoQuerySchema
 */
export const FilterSchema = z
  .object({
    limit: z
      .number()
      .min(1, { message: "Limit must be greater than 0." })
      .max(100, { message: "Limit cannot exceed 100." })
      .default(10),
    skip: z.number().min(0, { message: "Skip cannot be negative." }).default(0),
    sort: z.record(z.string(), SortOrderSchema).optional(),
    query: MongoQuerySchema.optional(),
    select: z.array(z.string()).optional(),
    populate: z.array(z.string()).optional(),
  })
  .optional();

/**
 * Infer TypeScript type from Zod schema
 */
export type FilterDTO = z.infer<typeof FilterSchema>;

/**
 * Define String schema
 */
export const StringSchema = z
  .string()
  .min(1, "String cannot be empty")
  .max(255, "String is too long");

/**
 * Common address validation schema that can be reused across models.
 * Provides validation for address-related fields.
 *
 * @example
 * ```typescript
 * const userSchema = z.object({
 *   name: z.string(),
 *   address: AddressSchema
 * });
 * ```
 */
export const AddressSchema = z.object({
  address: z.string().optional(),
  addressDescription: z.string().optional(),
  locationType: z.enum(["Point", "Polygon"]).default("Point"),
  coordinates: z.tuple([z.number(), z.number()]),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  country: z.string().optional(),
  state: z.string().optional(),
  city: z.string().optional(),
  postCode: z.string().optional(),
  note: z.string().optional(),
  placeId: z.string().optional(),
});


/**
 * Common duration validation schema that can be reused across models.
 * Provides validation for duration fields.
 *
 * @example
 * ```typescript
 * const subscriptionSchema = z.object({
 *   fee: z.number(),
 *   duration: DurationSchema
 * });
 * ```
 */

export const DurationSchema = z.object({
  start: z.union([ZodValidation.dateString('Start'), ZodValidation.date('Start')]),
  end: z.union([ZodValidation.dateString('End'), ZodValidation.date('End')]).optional()
})