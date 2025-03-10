import { Connection, createConnection } from 'mongoose';
import {getDiscriminatorModelForClass, getModelForClass, ReturnModelType} from '@typegoose/typegoose';
import {AnyParamConstructor, IModelOptions} from "@typegoose/typegoose/lib/types";

import { applySoftDeletePlugin } from './plugins/soft-delete-plugin';

// Apply the soft delete plugin globally before any connections or models
applySoftDeletePlugin();
let globalConnection: Connection | undefined;

// Track pending models that were requested before connection initialization
let pendingModels: Array<{
    Class: any,
    options?: IModelOptions,
    callback: (model: any) => void
}> = [];
let isConnectionInitialized = false;

export async function initGlobalConnection(uri: string, environment: string) {
    if (!globalConnection) {
        globalConnection = createConnection(uri, {
            dbName: `lyxa-${environment}-global`,
        });

        // Connection is now initialized
        isConnectionInitialized = true;

        // Process any pending models
        for (const { Class, options, callback } of pendingModels) {
            const model = getModelForClass(Class, {
                existingConnection: globalConnection,
                ...options
            });
            callback(model);
        }
        pendingModels = [];
    }
    return globalConnection;
}

/**
 * Creates a Typegoose model from a class (with a single, global connection).
 * If connection is not yet initialized, returns a proxy that will resolve to the model
 * once the connection is established.
 */
export function createGlobalModel<T extends AnyParamConstructor<any>>(
    Class: T,
    options?: IModelOptions
): ReturnModelType<T> {
    if (globalConnection && isConnectionInitialized) {
        // Normal behavior - create and return the model
        return getModelForClass(Class, { existingConnection: globalConnection, ...options });
    } else {
        // Connection not initialized yet - create a proxy object
        let modelInstance: any = null;

        const modelProxy = new Proxy({}, {
            get: function(target, prop) {
                if (!modelInstance) {
                    throw new Error('Model not initialized yet. Database connection pending.');
                }
                return modelInstance[prop];
            }
        }) as ReturnModelType<T>;

        // Store this request to be processed when connection is initialized
        pendingModels.push({
            Class,
            options,
            callback: (model) => {
                modelInstance = model;
            }
        });

        return modelProxy;
    }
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
