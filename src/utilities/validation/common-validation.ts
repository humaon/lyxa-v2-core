import { z } from 'zod';
import { DTO, ZodValidation } from './global-validation';
import { GeoLocationType, HolidayWorkStatus, WeekDay, WorkStatus } from '../enum';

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

const sortSchema = z.record(z.string(), z.union([z.literal(1), z.literal(-1)]));

const populateSchema: z.ZodType<any> = z.lazy(() =>
	z.object({
		path: z.string(), // required
		select: z.record(z.string(), z.union([z.literal(0), z.literal(1)])).optional(),
		match: z.record(z.string(), z.any()).optional(),
		options: z
			.object({
				sort: sortSchema.optional(),
				limit: z.number().optional(),
				skip: z.number().optional(),
			})
			.optional(),
		populate: z.union([populateSchema, z.array(populateSchema)]).optional(),
	})
);

/**
 * Define the filter schema using MongoQuerySchema
 */
export const FilterSchema = z
	.object({
		size: z
			.number()
			.min(1, { message: 'Size must be greater than 0.' })
			.max(100, { message: 'Size cannot exceed 100.' })
			.optional()
			.default(10),
		page: z.number().min(1, { message: 'Page number must be at least 1.' }).optional().default(1),
		sort: sortSchema.optional(),
		query: MongoQuerySchema.optional(),
		select: z.record(z.string(), z.union([z.literal(0), z.literal(1)])).optional(),
		populate: z.union([populateSchema, z.array(populateSchema)]).optional(),
		search: z.object({ searchKey: z.string(), searchFields: z.array(z.string()).optional() }).optional(),
	})
	.optional();

/**
 * Infer TypeScript type from Zod schema
 */
export type FilterDTO = z.infer<typeof FilterSchema>;

/**
 * Define String schema
 */
export const StringSchema = z.string().min(1, 'String cannot be empty').max(255, 'String is too long');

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
	address: ZodValidation.string('Address'),
	description: ZodValidation.string('Description').optional(),
	city: ZodValidation.string('City'),
	state: ZodValidation.string('State'),
	country: ZodValidation.string('Country'),
	location: z.object({
		type: ZodValidation.enumType(GeoLocationType, 'GeoLocationType').default(GeoLocationType.POINT),
		coordinates: z.tuple([
			ZodValidation.number('Longitude', { min: -180, max: 180 }),
			ZodValidation.number('Latitude', { min: -90, max: 90 }),
		]),
	}),
	latitude: ZodValidation.number('Latitude', { min: -90, max: 90 }),
	longitude: ZodValidation.number('Longitude', { min: -180, max: 180 }),
	zone: ZodValidation.objectId('Zone').optional(),
});
export type AddressDTO = DTO<typeof AddressSchema>;

/**
 * Common user address validation schema that can be reused across models.
 * Provides validation for address-related fields.
 *
 * @example
 * ```typescript
 * const userSchema = z.object({
 *   name: z.string(),
 *   address: UserAddressSchema
 * });
 * ```
 */
export const UserAddressSchema = AddressSchema.extend({
	addressLabel: ZodValidation.string('Address Label'),
	apartment: ZodValidation.string('Apartment'),
	buildingName: ZodValidation.string('Building Name'),
	deliveryOption: ZodValidation.string('Delivery Option').optional(),
	instructions: ZodValidation.string('Instructions').optional(),
});
export type UserAddressDTO = DTO<typeof UserAddressSchema>;

/**
 * Common courier address validation schema that can be reused across models.
 * Provides validation for address-related fields.
 *
 * @example
 * ```typescript
 * const courierAddressSchema = z.object({
 *   name: z.string(),
 *   address: courierAddressSchema
 * });
 * ```
 */
export const CourierAddressSchema = UserAddressSchema.extend({
	name: ZodValidation.string('Name'),
	phoneNumber: ZodValidation.string('Phone Number'),
});
export type CourierAddressDTO = DTO<typeof CourierAddressSchema>;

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
	start: ZodValidation.date('Start'),
	end: ZodValidation.date('End').optional(),
});

/**
 * Common Work Hour validation schema that can be reused across models.
 * Provides validation for workHourSetting fields.
 *
 * @example
 * ```typescript
 * const settingSchema = z.object({
 *   vat: z.number(),
 *   workHourSetting: WorkHourSettingSchema
 * });
 * ```
 */
const StartEndTimeSchema = z.object({
	start: ZodValidation.string('Start'),
	end: ZodValidation.string('End'),
});

export const NormalHourSchema = z.object({
	day: ZodValidation.enumType(WeekDay, 'Day'),
	status: ZodValidation.enumType(WorkStatus, 'Status'),
	openingHours: ZodValidation.array(StartEndTimeSchema).default([]),
});

export const HolidayHourSchema = z.object({
	date: ZodValidation.date('Date'),
	status: ZodValidation.enumType(HolidayWorkStatus, 'Status'),
	closingHour: StartEndTimeSchema,
});

export const WorkHourSettingSchema = z.object({
	normalHours: ZodValidation.array(NormalHourSchema).default([]),
	holidayHours: ZodValidation.array(HolidayHourSchema).default([]),
});

/**
 * Schema for validating user login credentials.
 * This schema ensures that the provided email and password meet the required validation rules.
 *
 * @example
 * ```typescript
 * const credentials = {
 *   email: 'user@example.com',
 *   password: 'securePassword123',
 * };
 * ```
 */
export const LoginSchema = z.object({
	email: ZodValidation.email('Email', {
		requiredMessage: 'Please enter a valid email address.',
		invalidMessage: 'Please enter a valid email address.',
	}),
	password: ZodValidation.string('Password', { requiredMessage: 'Please enter password' }),
});
export type LoginDTO = DTO<typeof LoginSchema>;

const metadataSchema = z.object({
	page: ZodValidation.number(),
	size: ZodValidation.number(),
	totalElements: ZodValidation.number(),
	totalPages: ZodValidation.number(),
});
export const createPaginatedSchema = <T>(documentSchema: z.ZodSchema<T>) =>
	z.object({
		metadata: metadataSchema.optional(),
		documents: ZodValidation.array(documentSchema),
	});

export const createResponseSchema = <T>(schema: z.ZodSchema<T>) =>
	z.object({
		success: ZodValidation.boolean(),
		message: ZodValidation.string(),
		data: z.union([createPaginatedSchema(schema), schema]).optional(),
	});

/**
 * Schema for validating token data, typically used for authentication.
 * This schema ensures that the provided access token and refresh token are valid strings.
 *
 * @example
 * ```typescript
 * const tokens = {
 *   accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
 *   refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
 * };
 * ```
 */
export const TokenSchema = z.object({
	accessToken: ZodValidation.string('AccessToken'),
	refreshToken: ZodValidation.string('RefreshToken'),
});

/**
 * Schema validation for sorting order
 */
export const UpdateSortingOrderSchema = z.object({
	_id: ZodValidation.objectId('_id'),
	newPosition: ZodValidation.number('newPosition'),
});
export type UpdateSortingOrderDTO = DTO<typeof UpdateSortingOrderSchema>;

/**
 * Schema validation for delete
 */
export const DeleteSchema = z.object({
	_id: ZodValidation.objectId('_id'),
	softDelete: ZodValidation.boolean('Soft Delete').default(true),
});
export type DeleteDTO = DTO<typeof DeleteSchema>;

/**
 * Schema validation for Id
 */
export const IdSchema = ZodValidation.objectId();

/**
 * Schema validation get by id
 */
export const GetByIdInputSchema = z.object({
	_id: ZodValidation.objectId('_id'),
	select: z.record(z.string(), z.union([z.literal(0), z.literal(1)])).optional(),
	populate: z.union([populateSchema, z.array(populateSchema)]).optional(),
});
export type GetByIdInputDTO = DTO<typeof GetByIdInputSchema>;

export const GetOneQuerySchema = z.object({
	query: MongoQuerySchema.optional(),
	select: z.record(z.string(), z.union([z.literal(0), z.literal(1)])).optional(),
	populate: z.union([populateSchema, z.array(populateSchema)]).optional(),
})

export type GetOneQueryDTO = DTO<typeof GetOneQuerySchema>;

const ShareableLinkSchema = z.object({
	link: ZodValidation.url(),
});

export const ShareableLinkResponseSchema = createResponseSchema(ShareableLinkSchema);
export type ShareableLinkDTO = DTO<typeof ShareableLinkSchema>;
