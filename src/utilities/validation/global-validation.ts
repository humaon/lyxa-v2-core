import { z } from 'zod';
import { mongoose } from '@typegoose/typegoose';
import { parsePhoneNumberFromString } from 'libphonenumber-js';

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
		return z.union(
			[
				z
					.string({ required_error: `${field} is required` })
					.refine(val => mongoose.Types.ObjectId.isValid(val), {
						message: `${field} must be a valid ObjectID`,
					})
					.transform(val => new mongoose.Types.ObjectId(val)),
				z.instanceof(mongoose.Types.ObjectId, {
					message: `${field} must be a valid ObjectID`,
				}),
			],
			{ message: `${field} is required` }
		);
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
	 * @param min - Minimum number (optional)
	 * @param max - MAximum number (optional)
	 * @param options - options (optional)
	 * @returns A Zod schema that validates numbers with minimum length
	 *
	 * @example
	 * ```typescript
	 * const nameSchema = ZodValidation.Number("Price");
	 * ```
	 */
	static number(
		field: string = 'Field',
		options?: {
			min?: number;
			max?: number;
			isInt?: boolean;
			isPositive?: boolean;
			isNonpositive?: boolean;
			isNegative?: boolean;
			isNonnegative?: boolean;
		}
	) {
		let schema = z.number({
			required_error: `${field} is required`,
			invalid_type_error: `${field} must be a number`,
		});

		// Range validation
		if (options?.min !== undefined) {
			schema = schema.gte(options?.min, {
				message: `${field} must be at least ${options?.min}`,
			});
		}
		if (options?.max !== undefined) {
			schema = schema.lte(options?.max, {
				message: `${field} must be at most ${options?.max}`,
			});
		}

		// Option validation
		if (options?.isInt) {
			schema = schema.int({ message: `${field} must be an integer` });
		}
		if (options?.isPositive) {
			schema = schema.positive({ message: `${field} must be positive` });
		}
		if (options?.isNonpositive) {
			schema = schema.nonpositive({ message: `${field} must be non-positive` });
		}
		if (options?.isNegative) {
			schema = schema.negative({ message: `${field} must be negative` });
		}
		if (options?.isNonnegative) {
			schema = schema.nonnegative({ message: `${field} must be non-negative` });
		}

		return schema;
	}

	/**
	 * Creates a required string validation with a minimum length.
	 * The string is also trimmed to remove leading/trailing whitespace.
	 *
	 * @param field - The name of the field to be included in the error message
	 * @param minLength - Minimum required length (optional)
	 * @param maxLength - Maximum required length (optional)
	 * @param regex - Regular expression (optional)
	 * @returns A Zod schema that validates strings with minimum length
	 *
	 * @example
	 * ```typescript
	 * const nameSchema = ZodValidation.String("Name");
	 * ```
	 */
	static string(
		field: string = 'Field',
		options?: {
			minLength?: number;
			maxLength?: number;
			optional?: boolean;
			nullable?: boolean;
			minMessage?: string;
			maxMessage?: string;
			requiredMessage?: string;
			regex?: { pattern: RegExp; message: string }; // Add regex option
		}
	) {
		let schema = z.string({
			required_error: options?.requiredMessage || `${field} is required`,
		});

		if (options?.minLength) {
			schema = schema.min(
				options.minLength,
				options.minMessage || `${field} must be at least ${options.minLength} characters`
			);
		}

		if (options?.maxLength) {
			schema = schema.max(
				options.maxLength,
				options.maxMessage || `${field} shouldn’t exceed ${options.maxLength} characters`
			);
		}

		// Check for regex pattern and add regex validation
		if (options?.regex) {
			schema = schema.regex(options.regex.pattern, options.regex.message);
		}

		if (options?.nullable && options?.optional) {
			return schema.nullish();
		}
		if (options?.nullable) {
			return schema.nullable();
		}
		if (options?.optional) {
			return schema.optional();
		}

		return schema;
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
	static email(
		field: string = 'Email',
		options?: {
			requiredMessage?: string;
			invalidMessage?: string;
			optional?: boolean;
			nullable?: boolean;
		}
	) {
		const schema = z
			.string({
				required_error: options?.requiredMessage || `${field} is required`,
			})
			.email(options?.invalidMessage || `${field} must be a valid email address`);

		if (options?.nullable && options?.optional) {
			return schema.nullish();
		}
		if (options?.nullable) {
			return schema.nullable();
		}
		if (options?.optional) {
			return schema.optional();
		}
		return schema;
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
		return z.string({ required_error: `${field} is required` }).refine(
			value => {
				try {
					const phone = parsePhoneNumberFromString(value);
					return phone?.isValid();
				} catch {
					return false;
				}
			},
			{
				message: `please input a valid phone number`,
			}
		);
	}

	/**
	 * Creates a date validation.
	 * Validates that the input is a JavaScript Date object.
	 *@param field - The name of the field to be included in the error message
	 *@param minDate - Minimum required date (optional)
	 *@param maxDate - Maximum required date (optional)
	 * @returns A Zod schema that validates Date objects
	 *
	 * @example
	 * ```typescript
	 * const createdAtSchema = ZodValidation.date();
	 * ```
	 */
	static date(field: string = 'Field', minDate?: Date, maxDate?: Date) {
		return z
			.union(
				[
					z
						.string({ required_error: `${field} is required` })
						.refine(val => {
							const date = new Date(val);
							return !isNaN(date.getTime());
						}, `${field} must be a valid date`)
						.transform(val => new Date(val)),
					z.date({
						required_error: `${field} is required`,
						invalid_type_error: `${field} must be a valid date`,
					}),
				],
				{ message: `${field} is required` }
			)
			.refine(
				val => minDate === undefined || val >= minDate,
				`${field} must be on or after ${minDate?.toISOString()}`
			)
			.refine(
				val => maxDate === undefined || val <= maxDate,
				`${field} must be on or before ${maxDate?.toISOString()}`
			);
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
	 * @param maxItems - Maximum number of items required (optional)
	 * @returns A Zod schema that validates arrays
	 *
	 * @example
	 * ```typescript
	 * const tagsSchema = ZodValidation.array(z.string(), "At least one tag required", 1);
	 * ```
	 */
	static array<T extends z.ZodTypeAny>(
		schema: T,
		field: string = 'Array',
		minItems?: number,
		maxItems?: number
	) {
		let arraySchema = z.array(schema, {
			required_error: `${field} is required`,
		});

		if (minItems === 1) {
			arraySchema = arraySchema.min(1, `${field} cannot be empty`);
		}
		if (minItems !== undefined && minItems !== 1) {
			arraySchema = arraySchema.min(minItems, `${field} must have at least ${minItems} items`);
		}
		if (maxItems !== undefined) {
			arraySchema = arraySchema.max(maxItems, `${field} must have at most ${maxItems} items`);
		}

		return arraySchema;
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
		this.baseSchema = this.createBaseSchema(baseFields);
	}

	/**
	 * Creates the base schema with optional timestamps and tracking fields.
	 */
	private createBaseSchema(baseFields: T) {
		const additionalFields = this.includeTracking
			? ZodValidation.trackingFields()
			: this.includeTimestamps
				? ZodValidation.timestamps()
				: {};

		return z.object({
			...baseFields,
			...additionalFields,
		});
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
		return this.baseSchema.strict();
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
		return this.baseSchema
			.extend({
				_id: ZodValidation.objectId(),
			})
			.partial()
			.passthrough();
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
	 * fields that should not be updatable.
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
	getUpdateSchema(excludeFields: ExcludeFromUpdate = { createdAt: true, updatedAt: true }) {
		const entitySchema = this.getEntitySchema();

		// Simple approach - just make everything optional
		if (Object.keys(excludeFields).length === 0) {
			return entitySchema;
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
		return z.object(filteredShape).partial().strict();
	}

	/**
	 * Gets the schema for validating a delete request.
	 * Used for validating parameters in delete requests, including the entity ID and soft delete flag.
	 *
	 * @returns The delete validation schema
	 *
	 * @example
	 * ```typescript
	 * const deleteSchema = userBuilder.getDeleteSchema();
	 * ```
	 */
	getDeleteSchema() {
		return z.object({
			_id: ZodValidation.objectId('_id'),
			softDelete: ZodValidation.boolean('Soft Delete').default(true),
		});
	}

	/**
	 * Creates an update schema by optionally extending the base schema with additional fields
	 * and optionally omitting specified fields.
	 *
	 * @param extendFields - Optional fields to add to the schema (e.g., `_id`, `softDelete`).
	 * @param omitFields - Optional fields to omit from the base schema (e.g., `name`).
	 * @returns A new Zod schema for updates.
	 */
	updateBaseSchema(extendFields?: z.ZodRawShape, omitFields?: string[]) {
		let schema: z.ZodObject<any> = this.baseSchema;

		if (omitFields && omitFields.length > 0) {
			schema = schema.omit(omitFields.reduce((acc, key) => ({ ...acc, [key]: true }), {}));
		}

		if (extendFields) {
			schema = schema.extend({ _id: ZodValidation.objectId().optional(), ...extendFields });
		}

		return schema;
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
	getAllSchemas(excludeFromUpdate?: ExcludeFromUpdate) {
		return {
			BaseSchema: this.getBaseSchema(),
			EntitySchema: this.getEntitySchema(),
			IdSchema: this.getIdSchema(),
			UpdateSchema: this.getUpdateSchema(excludeFromUpdate),
			DeleteSchema: this.getDeleteSchema(),
		};
	}
}

/**
 * Type helper for creating DTO types from creation schemas.
 * Used to derive the type for creating new entities.
 *
 * @template T - The schema type
 *
 * @example
 * ```typescript
 * type CreateUserDTO = DTO<typeof UserValidationSchema>;
 * ```
 */
export type DTO<T extends z.ZodType> = z.infer<T>;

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
export type PaginatedResponse<T> = {
	metadata: {
		page: number;
		size: number;
		totalElements: number;
		totalPages: number;
	};
	documents: T[];
};

export function createSchemaBuilder<T extends z.ZodRawShape>(
	baseFields: T,
	includeTimestamps: boolean = true,
	includeTracking: boolean = false
) {
	return new SchemaBuilder(baseFields, includeTimestamps, includeTracking);
}
