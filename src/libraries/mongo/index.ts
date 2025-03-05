import { Connection, createConnection } from 'mongoose';
import {getDiscriminatorModelForClass, getModelForClass, ReturnModelType} from '@typegoose/typegoose';
import {AnyParamConstructor, IModelOptions} from "@typegoose/typegoose/lib/types";

import { applySoftDeletePlugin } from './plugins/soft-delete-plugin';

// Apply the soft delete plugin globally before any connections or models
applySoftDeletePlugin();
let globalConnection: Connection | undefined;

export async function initGlobalConnection(uri: string, environment: string) {
    if (!globalConnection) {
        globalConnection = createConnection(uri, {
            dbName: `lyxa-${environment}-global`,
        });
    }
    return globalConnection;
}

/**
 * Creates a Typegoose model from a class (with a single, global connection).
 */
export function createGlobalModel<T extends AnyParamConstructor<any>>(
    Class: T
): ReturnModelType<T> {
    if (!globalConnection) {
        throw new Error(
            'Global connection not initialized. Call initGlobalConnection(...) first.'
        );
    }
    return getModelForClass(Class, { existingConnection: globalConnection });
}

/**
 * Creates a Typegoose *discriminator* model from a base model,
 * using a derived sub-class & optional discriminator value.
 *
 * @param baseModel         The ReturnModelType (model) for the base class
 * @param subClass          The derived class constructor
 * @param discriminatorName A string to label this sub-class (e.g. "DOG")
 * @param options           Additional model options
 */
export function createGlobalDiscriminatorModel<
    Base extends AnyParamConstructor<any>,
    Sub extends AnyParamConstructor<any>,
>(
    baseModel: ReturnModelType<Base>,
    subClass: Sub,
    discriminatorName?: string,
    options?: IModelOptions,
): ReturnModelType<Sub> {
    if (!globalConnection) {
        throw new Error(
            'Global connection not initialized. Call initGlobalConnection(...) first.',
        );
    }

    return getDiscriminatorModelForClass(baseModel, subClass, discriminatorName, {
        existingConnection: globalConnection,
        ...options,
    });
}
