import { z } from 'zod';
import { mongoose } from '@typegoose/typegoose';

/**
 * Enhanced validation utilities for creating robust Zod schemas.
 * This class provides a collection of static methods to create common validation patterns.
 *
 * @example
 * ```typescript
 * const userSchema = z.object({
 *   username: ZodValidation.requiredString("Username is required"),
 *   email: ZodValidation.email(),
 *   role: ZodValidation.enumType(UserRole)
 * });
 * ```
 */
export class ZodValidation {
	/**
	 * Creates a union type that accepts both string ObjectId and mongoose ObjectId instance.
	 * This is useful when dealing with both raw string IDs and Mongoose ObjectId instances.
	 *
	 * @param field - The name of the field to be included in the error message
	 * @returns A Zod union schema that accepts both string and ObjectId
	 *
	 * @example
	 * ```typescript
	 * const idSchema = ZodValidation.objectIdUnion();
	 * // Accepts "507f1f77bcf86cd799439011" or new mongoose.Types.ObjectId("507f1f77bcf86cd799439011")
	 * ```
	 */
	static objectId(field: string = 'Field') {
		return z.union([
			z.string().refine(val => mongoose.Types.ObjectId.isValid(val), {
				message: `Invalid ${field} ObjectID format`,
			}),
			z.instanceof(mongoose.Types.ObjectId).transform(val => val.toString()),
		]);
	}

	/**
	 * Creates an enum validation with custom error message.
	 * This validates that a value is one of the values defined in the enum.
	 *
	 * @template T - Type of the enum
	 * @param enumObj - The enum object to validate against
	 * @param field - The name of the field to be included in the error message
	 * @returns A Zod schema that validates against the provided enum
	 *
	 * @example
	 * ```typescript
	 * enum UserRole { ADMIN = "admin", USER = "user" }
	 * const roleSchema = ZodValidation.enumType(UserRole, "Invalid user role");
	 * ```
	 */
	static enumType<T extends z.EnumLike>(enumObj: T, field: string = 'Field') {
		return z.nativeEnum(enumObj, {
			message: `${field} must be one of: ${Object.values(enumObj).join(', ')}`,
		});
	}

	/**
	 * Creates a required number validation with a minimum length.
	 * The number is also trimmed to remove leading/trailing whitespace.
	 *
	 * @param field - The name of the field to be included in the error message
	 * @param minLength - Minimum required length (default: 1)
	 * @returns A Zod schema that validates numbers with minimum length
	 *
	 * @example
	 * ```typescript
	 * const nameSchema = ZodValidation.Number("Price");
	 * ```
	 */
	static number(field: string = 'Field', minLength?: number) {
		const numberSchema = z.number({
			required_error: `${field} is required`,
			invalid_type_error: `${field} must be a number`,
		});
		return minLength !== undefined
			? numberSchema.min(minLength, `${field} value must be greater than or equal to ${minLength}`)
			: numberSchema;
	}

	/**
	 * Creates a required string validation with a minimum length.
	 * The string is also trimmed to remove leading/trailing whitespace.
	 *
	 * @param field - The name of the field to be included in the error message
	 * @param minLength - Minimum required length (default: 1)
	 * @returns A Zod schema that validates strings with minimum length
	 *
	 * @example
	 * ```typescript
	 * const nameSchema = ZodValidation.String("Name");
	 * ```
	 */
	static string(field: string = 'Field', minLength?: number) {
		const stringSchema = z
			.string({ required_error: `${field} is required`, invalid_type_error: `${field} must be a string` })
			.trim();

		return minLength !== undefined
			? stringSchema.min(minLength, `${field} value length must be greater than or equal to ${minLength}`)
			: stringSchema;
	}

	/**
	 * Creates an email validation.
	 * Validates that the string is a valid email address format.
	 *
	 * @param field - The name of the field to be included in the error message
	 * @returns A Zod schema that validates email addresses
	 *
	 * @example
	 * ```typescript
	 * const emailSchema = ZodValidation.email("Please enter a valid email");
	 * ```
	 */
	static email(field: string = 'Field') {
		return z
			.string({ required_error: `${field} is required` })
			.email(`${field} must be a valid email address`);
	}

	/**
	 * Creates a URL validation.
	 * Validates that the string is a valid URL format.
	 *
	 * @param field - The name of the field to be included in the error message
	 * @returns A Zod schema that validates URLs
	 *
	 * @example
	 * ```typescript
	 * const websiteSchema = ZodValidation.url("Please enter a valid URL");
	 * ```
	 */
	static url(field: string = 'Field') {
		return z.string({ required_error: `${field} is required` }).url(`${field} must be a valid URL`);
	}

	/**
	 * Creates a phone number validation schema using a regex pattern for global phone numbers.
	 *
	 * @param field - The name of the field to be included in the error message
	 * @returns A Zod schema that validates phone numbers
	 *
	 * @example
	 * ```typescript
	 * const phoneSchema = ZodValidation.phoneNumber("Phone number");
	 * ```
	 */
	static phoneNumber(field: string = 'Field') {
		return z
			.string({ required_error: `${field} is required` })
			.regex(/^[+]{1}(?:[0-9\-\\(\\)\\/.]\s?){6,15}[0-9]{1}$/, `${field} must be a valid phone number`);
	}

	/**
	 * Creates a date string validation that ensures the input is a valid date.
	 * Validates that the string can be parsed as a valid date.
	 *
	 * @param field - The name of the field to be included in the error message
	 * @returns A Zod schema that validates date strings
	 *
	 * @example
	 * ```typescript
	 * const birthDateSchema = ZodValidation.dateString("Please enter a valid date");
	 * ```
	 */
	static dateString(field: string = 'Field') {
		return z.string({ required_error: `${field} is required` }).refine(val => !isNaN(Date.parse(val)), {
			message: `${field} must be a valid date format`,
		});
	}

	/**
	 * Creates a date validation.
	 * Validates that the input is a JavaScript Date object.
	 *@param field - The name of the field to be included in the error message
	 * @returns A Zod schema that validates Date objects
	 *
	 * @example
	 * ```typescript
	 * const createdAtSchema = ZodValidation.date();
	 * ```
	 */
	static date(field: string = 'Field') {
		return z.date({
			required_error: `${field} is required`,
			invalid_type_error: `${field} must be a date`,
		});
	}

	/**
	 * Creates a boolean validation with an optional default value.
	 *
	 * @param field - The name of the field to be included in the error message
	 * @returns A Zod schema that validates booleans
	 *
	 * @example
	 * ```typescript
	 * const isActiveSchema = ZodValidation.boolean(true); // Defaults to true
	 * ```
	 */
	static boolean(field: string = 'Field') {
		return z.boolean({
			required_error: `${field} is required`,
			invalid_type_error: `${field} must be a boolean`,
		});
	}

	/**
	 * Creates an array validation with optional minimum items constraint.
	 *
	 * @template T - Type of the schema for array items
	 * @param schema - The schema for validating array items
	 * @param field - The name of the field to be included in the error message
	 * @param minItems - Minimum number of items required (optional)
	 * @returns A Zod schema that validates arrays
	 *
	 * @example
	 * ```typescript
	 * const tagsSchema = ZodValidation.array(z.string(), "At least one tag required", 1);
	 * ```
	 */
	static array<T extends z.ZodTypeAny>(schema: T, field: string = 'Array', minItems?: number) {
		const arraySchema = z.array(schema);
		return minItems !== undefined ? arraySchema.min(minItems, `${field} cannot be empty`) : arraySchema;
	}

	/**
	 * Standard timestamp fields for entities.
	 * Includes createdAt, updatedAt, and deletedAt fields.
	 *
	 * @returns An object containing timestamp field schemas
	 *
	 * @example
	 * ```typescript
	 * const userSchema = z.object({
	 *   name: z.string(),
	 *   ...ZodValidation.timestamps()
	 * });
	 * ```
	 */
	static timestamps() {
		return {
			createdAt: z.date().nullable().optional(),
			updatedAt: z.date().nullable().optional(),
			deletedAt: z.date().nullable().optional(),
		};
	}

	/**
	 * Common fields for tracking model metadata.
	 * Includes timestamps and user tracking fields (createdBy, updatedBy, deletedBy).
	 *
	 * @returns An object containing tracking field schemas
	 *
	 * @example
	 * ```typescript
	 * const postSchema = z.object({
	 *   title: z.string(),
	 *   content: z.string(),
	 *   ...ZodValidation.trackingFields()
	 * });
	 * ```
	 */
	static trackingFields() {
		return {
			createdBy: ZodValidation.objectId().optional(),
			updatedBy: ZodValidation.objectId().optional(),
			deletedBy: ZodValidation.objectId().optional(),
			...ZodValidation.timestamps(),
		};
	}
}

/**
 * Represents the common fields to exclude from update operations.
 * This is used to specify which fields should not be updateable.
 *
 * @example
 * ```typescript
 * const excludeFields: ExcludeFromUpdate = {
 *   createdAt: true,
 *   createdBy: true,
 *   status: true  // Prevent status from being updated
 * };
 * ```
 */
export type ExcludeFromUpdate = {
	createdAt?: true;
	updatedAt?: true;
	deletedAt?: true;
	createdBy?: true;
	_id?: true;
} & Record<string, true>;

/**
 * Schema builder for creating consistent CRUD schemas.
 * Provides utility methods to generate schemas for create, read, update, and delete operations.
 *
 * @template T - Type of the base schema shape
 *
 * @example
 * ```typescript
 * const userBuilder = new SchemaBuilder({
 *   name: z.string(),
 *   email: z.string().email()
 * });
 *
 * const schemas = userBuilder.getAllSchemas();
 * ```
 */
export class SchemaBuilder<T extends z.ZodRawShape> {
	private baseSchema: z.ZodObject<T>;

	/**
	 * Create a new schema builder
	 *
	 * @param baseFields - The base fields for the schema
	 * @param includeTimestamps - Whether to include timestamp fields (default: true)
	 * @param includeTracking - Whether to include tracking fields (createdBy, etc.) (default: false)
	 *
	 * @example
	 * ```typescript
	 * const userFields = {
	 *   name: ZodValidation.requiredString(),
	 *   email: ZodValidation.email()
	 * };
	 *
	 * // With timestamps
	 * const builder1 = new SchemaBuilder(userFields);
	 *
	 * // Without timestamps
	 * const builder2 = new SchemaBuilder(userFields, false);
	 *
	 * // With tracking fields
	 * const builder3 = new SchemaBuilder(userFields, true, true);
	 * ```
	 */
	constructor(
		baseFields: T,
		private includeTimestamps: boolean = true,
		private includeTracking: boolean = false
	) {
		if (includeTracking) {
			this.baseSchema = z.object({
				...baseFields,
				...ZodValidation.trackingFields(),
			});
		} else if (includeTimestamps) {
			this.baseSchema = z.object({
				...baseFields,
				...ZodValidation.timestamps(),
			});
		} else {
			this.baseSchema = z.object(baseFields);
		}
	}

	/**
	 * Gets the base validation schema without ID.
	 * Used for creating new entities.
	 *
	 * @returns The base schema for creating new entities
	 *
	 * @example
	 * ```typescript
	 * const createUserSchema = userBuilder.getBaseSchema();
	 * ```
	 */
	getBaseSchema() {
		return this.baseSchema;
	}

	/**
	 * Gets the schema for entities with ID.
	 * Used for representing complete entities with their ID.
	 *
	 * @returns The entity schema including ID
	 *
	 * @example
	 * ```typescript
	 * const userSchema = userBuilder.getEntitySchema();
	 * ```
	 */
	getEntitySchema() {
		return this.baseSchema.extend({
			_id: ZodValidation.objectId(),
		});
	}

	/**
	 * Gets the schema for validating an entity ID.
	 * Used for validating ID parameters in requests.
	 *
	 * @returns The ID validation schema
	 *
	 * @example
	 * ```typescript
	 * const userIdSchema = userBuilder.getIdSchema();
	 * ```
	 */
	getIdSchema() {
		return ZodValidation.objectId();
	}

	/**
	 * Gets the schema for updating an entity, excluding specified fields.
	 * Creates a partial schema where all fields are optional, and removes
	 * fields that should not be updateable.
	 *
	 * @param excludeFields - Fields to exclude from update operations
	 * @returns The update schema with excluded fields removed
	 *
	 * @example
	 * ```typescript
	 * // Prevent updating createdAt and status
	 * const updateUserSchema = userBuilder.getUpdateSchema({
	 *   createdAt: true,
	 *   status: true
	 * });
	 * ```
	 */
	getUpdateSchema(excludeFields: ExcludeFromUpdate = { createdAt: true }) {
		const entitySchema = this.getEntitySchema();

		// Simple approach - just make everything optional
		if (Object.keys(excludeFields).length === 0) {
			return entitySchema.partial();
		}

		// For the type-safe approach, we need to create a new schema
		// without the excluded fields and then make it partial

		// Get all fields from the entity schema
		const shape = entitySchema._def.shape();

		// Filter out the fields we want to exclude
		const filteredShape: z.ZodRawShape = {};
		for (const key in shape) {
			if (!excludeFields[key as keyof typeof excludeFields]) {
				filteredShape[key] = shape[key];
			}
		}

		// Create a new schema with the filtered fields
		return z.object(filteredShape).partial();
	}

	/**
	 * Gets all common schemas for an entity.
	 * Returns base, entity, ID, and update schemas in a single object.
	 *
	 * @param excludeFromUpdate - Fields to exclude from update operations
	 * @returns Object containing all schemas
	 *
	 * @example
	 * ```typescript
	 * const {
	 *   BaseSchema,   // For creating
	 *   EntitySchema, // For reading
	 *   IdSchema,     // For validating IDs
	 *   UpdateSchema  // For updating
	 * } = userBuilder.getAllSchemas();
	 * ```
	 */
	getAllSchemas(excludeFromUpdate: ExcludeFromUpdate = { createdAt: true }) {
		return {
			BaseSchema: this.getBaseSchema(),
			EntitySchema: this.getEntitySchema(),
			IdSchema: this.getIdSchema(),
			UpdateSchema: this.getUpdateSchema(excludeFromUpdate),
		};
	}
}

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
	locationType: z.enum(['Point', 'Polygon']).default('Point'),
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
 * Type helper for creating DTO types from creation schemas.
 * Used to derive the type for creating new entities.
 *
 * @template T - The schema type
 *
 * @example
 * ```typescript
 * type CreateUserDTO = CreateDTO<typeof UserValidationSchema>;
 * ```
 */
export type CreateDTO<T extends z.ZodType> = z.infer<T>;

/**
 * Type helper for creating DTO types from entity schemas.
 * Used to derive the type for complete entities.
 *
 * @template T - The schema type
 *
 * @example
 * ```typescript
 * type UserDTO = EntityDTO<typeof UserSchema>;
 * ```
 */
export type EntityDTO<T extends z.ZodType> = z.infer<T>;

/**
 * Type helper for creating DTO types from update schemas.
 * Used to derive the type for updating entities.
 *
 * @template T - The schema type
 *
 * @example
 * ```typescript
 * type UpdateUserDTO = UpdateDTO<typeof UpdateUserSchema>;
 * ```
 */
export type UpdateDTO<T extends z.ZodType> = z.infer<T>;

/**
 * Type alias for ID DTOs.
 * Represents the type of entity IDs (string).
 *
 * @example
 * ```typescript
 * type UserIdDTO = IdDTO;
 * ```
 */
export type IdDTO = string;

/**
 * Creates a schema builder for an entity.
 * Helper function to create a new SchemaBuilder instance.
 *
 * @template T - Type of the base schema shape
 * @param baseFields - Base fields for the entity
 * @param includeTimestamps - Whether to include timestamp fields (default: true)
 * @param includeTracking - Whether to include tracking fields (default: false)
 * @returns A new SchemaBuilder instance
 *
 * @example
 * ```typescript
 * const userFields = {
 *   name: ZodValidation.requiredString(),
 *   email: ZodValidation.email()
 * };
 *
 * const userSchemaBuilder = createSchemaBuilder(userFields);
 * const userSchemaBuilder = createSchemaBuilder(userFields, true, true); // With tracking
 * ```
 */
export function createSchemaBuilder<T extends z.ZodRawShape>(
	baseFields: T,
	includeTimestamps: boolean = true,
	includeTracking: boolean = false
) {
	return new SchemaBuilder(baseFields, includeTimestamps, includeTracking);
}
