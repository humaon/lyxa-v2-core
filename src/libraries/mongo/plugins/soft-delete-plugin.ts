
import { Schema, Query, Model } from 'mongoose';
import { getModelForClass, DocumentType, ReturnModelType } from '@typegoose/typegoose';
import { AnyParamConstructor } from '@typegoose/typegoose/lib/types';

/**
 * Extended Model interface with soft delete methods
 */
export interface SoftDeleteModel<T> extends Model<T> {
  softDelete(id: string): Promise<any>;
  softDeleteMany(filter?: any): Promise<any>;
  restore(id: string): Promise<any>;
  restoreMany(filter?: any): Promise<any>;
  findWithDeleted(filter?: any): any;
  findDeleted(filter?: any): any;
}

/**
 * Base class for models with soft delete
 */
export class SoftDeleteBase {
  deletedAt?: Date | null;
}

/**
 * Plugin that adds soft delete functionality to a mongoose schema
 */
export function softDeletePlugin(schema: Schema): void {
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

  // Add middleware to filter out soft-deleted documents
  const queryMiddleware = function(this: Query<any, any>) {
    if (!this.getQuery().deletedAt) {
      this.where({ deletedAt: null });
    }
  };

  // Apply the middleware to all relevant query methods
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

 schema.statics.findById = function(id: any, projection?: any, options?: any) {
    return this.findOne({ _id: id, deletedAt: null }, projection, options);
  };

  // Add instance methods
  schema.methods.softDelete = function() {
    this.deletedAt = new Date();
    return this.save();
  };

  schema.methods.restore = function() {
    this.deletedAt = null;
    return this.save();
  };

  // Add static methods
  schema.statics.softDelete = function(id: string) {
    return this.updateOne({ _id: id }, { deletedAt: new Date() });
  };

  schema.statics.softDeleteMany = function(filter = {}) {
    return this.updateMany(filter, { deletedAt: new Date() });
  };

  schema.statics.restore = function(id: string) {
    return this.updateOne({ _id: id }, { deletedAt: null });
  };

  schema.statics.restoreMany = function(filter = {}) {
    return this.updateMany(filter, { deletedAt: null });
  };

  schema.statics.findWithDeleted = function(filter = {}) {
    return this.find(filter);
  };

  schema.statics.findDeleted = function(filter = {}) {
    return this.find({ ...filter, deletedAt: { $ne: null } });
  };
}

/**
 * Apply the soft delete plugin globally to all mongoose schemas
 */
export function applySoftDeletePlugin(): void {
  const mongoose = require('mongoose');
  mongoose.plugin(softDeletePlugin);
}

/**
 * Create a model with soft delete capabilities and proper TypeScript types
 */
export function createSoftDeleteModel<T extends SoftDeleteBase>(
  modelClass: AnyParamConstructor<T>
): SoftDeleteModel<T> & ReturnModelType<AnyParamConstructor<T>> {
  const model = getModelForClass(modelClass);
  return model as any; // The plugin adds the methods, we just need to tell TypeScript they exist
}