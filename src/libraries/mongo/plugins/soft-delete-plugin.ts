import { Schema, Query, Model } from 'mongoose';
import { getModelForClass, ReturnModelType, mongoose } from '@typegoose/typegoose';
import { AnyParamConstructor } from '@typegoose/typegoose/lib/types';
import { GetByIdInputDTO, GetOneQueryDTO } from '../../../utilities/validation';

/**
 * Interface for models with soft delete capabilities
 */
export interface SoftDeleteModel<T> extends Model<T> {
	softDelete(_id: mongoose.Types.ObjectId): Promise<any>;
	softDeleteOne(filter: object): Promise<any>;
	softDeleteMany(filter?: object): Promise<any>;
	deleteRecord(filter: object, softDelete: boolean): Promise<any>;
	deleteRecords(filter: object, softDelete: boolean): Promise<any>;
	restore(_id: mongoose.Types.ObjectId): Promise<any>;
	restoreOne(filter: object): Promise<any>;
	restoreMany(filter?: object): Promise<any>;
	findWithDeleted(filter?: object): any;
	findDeleted(filter?: object): any;
	findRecordById(data: GetByIdInputDTO): Promise<any>;
	findOneRecord(data: GetOneQueryDTO): Promise<any>;
}

/**
 * Base class for models with soft delete functionality
 */
export class SoftDeleteBase {
	deletedAt?: Date | null;
}

/**
 * SoftDelete class providing soft deletion functionality for mongoose models
 */
export class SoftDelete {
	/**
	 * Apply soft delete plugin to a specific schema
	 * @param schema Mongoose schema to enhance with soft delete functionality
	 */
	public static applyToSchema(schema: Schema): void {
		// Add deletedAt field if it doesn't exist
		if (!schema.path('deletedAt')) {
			schema.add({
				deletedAt: {
					type: Date,
					default: null,
					index: true,
				},
			});
		}

		// Add schema middleware
		this.addQueryMiddleware(schema);

		// Add instance methods
		this.addInstanceMethods(schema);

		// Add static methods
		this.addStaticMethods(schema);
	}

	/**
	 * Apply soft delete plugin globally to all mongoose schemas
	 */
	public static applyGlobally(): void {
		const mongoose = require('mongoose');
		mongoose.plugin((schema: Schema) => this.applyToSchema(schema));
	}

	/**
	 * Create a model with soft delete capabilities and proper TypeScript types
	 * @param modelClass The class to create a model from
	 * @returns A model with soft delete functionality
	 */
	public static createModel<T extends SoftDeleteBase>(
		modelClass: AnyParamConstructor<T>
	): SoftDeleteModel<T> & ReturnModelType<AnyParamConstructor<T>> {
		const model = getModelForClass(modelClass);
		return model as any; // The plugin adds the methods, we just need to tell TypeScript they exist
	}

	/**
	 * Add query middleware to filter out soft-deleted documents
	 * @param schema Schema to add middleware to
	 */
	private static addQueryMiddleware(schema: Schema): void {
		const queryMiddleware = function (this: Query<any, any>) {
			if (!this.getQuery().deletedAt) {
				this.where({ deletedAt: null });
			}
		};

		// Apply middleware to relevant query methods
		schema.pre('find', queryMiddleware);
		schema.pre('findOne', queryMiddleware);
		schema.pre('findOneAndUpdate', queryMiddleware);
		schema.pre('findOneAndDelete', queryMiddleware);
		schema.pre('findOneAndReplace', queryMiddleware);
		schema.pre('updateOne', queryMiddleware);
		schema.pre('updateMany', queryMiddleware);
		// TypeScript workaround for count hook
		(schema as any).pre('count', queryMiddleware);
		schema.pre('countDocuments', queryMiddleware);
		(schema as any).pre('exists', queryMiddleware);

		// Override findById to respect soft delete
		schema.statics.findById = function (_id: mongoose.Types.ObjectId, projection?: any, options?: any) {
			return this.findOne({ _id, deletedAt: null }, projection, options);
		};
	}

	/**
	 * Add instance methods for soft delete operations
	 * @param schema Schema to add methods to
	 */
	private static addInstanceMethods(schema: Schema): void {
		schema.methods.softDelete = function () {
			this.deletedAt = new Date();
			return this.save();
		};

		schema.methods.restore = function () {
			this.deletedAt = null;
			return this.save();
		};
	}

	/**
	 * Add static methods for soft delete operations
	 * @param schema Schema to add methods to
	 */
	private static addStaticMethods(schema: Schema): void {
		schema.statics.softDelete = async function (_id: mongoose.Types.ObjectId) {
			const result = await this.updateOne({ _id }, { deletedAt: new Date() });
			return result.modifiedCount > 0;
		};

		schema.statics.softDeleteOne = async function (filter: object) {
			const result = await this.updateOne(filter, { deletedAt: new Date() });
			return result.modifiedCount > 0;
		};

		schema.statics.softDeleteMany = function (filter = {}) {
			return this.updateMany(filter, { deletedAt: new Date() });
		};

		schema.statics.deleteRecord = async function (filter: object, softDelete: boolean) {
			if (softDelete) {
				const result = await this.updateOne({ ...filter, deletedAt: null }, { deletedAt: new Date() }).lean();
				return Boolean(result.modifiedCount);
			} else {
				const result = await this.deleteOne(filter).lean();
				return Boolean(result.deletedCount);
			}
		};

		schema.statics.deleteRecords = async function (filter: object, softDelete: boolean) {
			if (softDelete) {
				const result = await this.updateMany(
					{ ...filter, deletedAt: null },
					{ deletedAt: new Date() }
				).lean();
				return Boolean(result.modifiedCount);
			} else {
				const result = await this.deleteMany(filter).lean();
				return Boolean(result.deletedCount);
			}
		};

		schema.statics.restore = function (_id: mongoose.Types.ObjectId) {
			return this.updateOne({ _id }, { deletedAt: null });
		};

		schema.statics.restoreOne = function (filter: object) {
			return this.updateOne(filter, { deletedAt: null });
		};

		schema.statics.restoreMany = function (filter = {}) {
			return this.updateMany(filter, { deletedAt: null });
		};

		schema.statics.findWithDeleted = function (filter = {}) {
			return this.find(filter);
		};

		schema.statics.findDeleted = function (filter = {}) {
			return this.find({ ...filter, deletedAt: { $ne: null } });
		};

		schema.statics.findRecordById = async function (data: GetByIdInputDTO) {
			const { _id, select, populate } = data;

			let result = this.findById(_id);

			if (select) {
				result = result.select(select) as any;
			}

			if (populate) {
				result = result.populate(populate);
			}

			return await result.exec();
		};

		schema.statics.findOneRecord = async function (data: GetOneQueryDTO) {
			const { query, select, populate } = data;

			let result = this.findOne(query || {});

			if (select) {
				result = result.select(select) as any;
			}

			if (populate) {
				result = result.populate(populate);
			}

			return await result.exec();
		}
	}
}

// Export convenience functions with the same names as before for backward compatibility
export const softDeletePlugin = (schema: Schema): void => SoftDelete.applyToSchema(schema);
export const applySoftDeletePlugin = (): void => SoftDelete.applyGlobally();
export const createSoftDeleteModel = <T extends SoftDeleteBase>(
	modelClass: AnyParamConstructor<T>
): SoftDeleteModel<T> & ReturnModelType<AnyParamConstructor<T>> => SoftDelete.createModel(modelClass);
