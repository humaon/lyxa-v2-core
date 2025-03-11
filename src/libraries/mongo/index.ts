import mongoose, { Connection, createConnection } from 'mongoose';
import { getDiscriminatorModelForClass, getModelForClass, ReturnModelType } from '@typegoose/typegoose';
import { AnyParamConstructor, IModelOptions } from "@typegoose/typegoose/lib/types";
import { applySoftDeletePlugin } from './plugins/soft-delete-plugin';

// Apply the soft delete plugin globally before any connections or models
applySoftDeletePlugin();

// Track connection status
let globalConnection: Connection | undefined;
let connectionPromise: Promise<Connection> | null = null;
let pendingModels = new Map<string, {
    Class: AnyParamConstructor<any>,
    options?: IModelOptions,
    resolve: (model: any) => void
}>();

let pendingDiscriminatorModels = new Map<string, {
    baseModel: any,
    subClass: AnyParamConstructor<any>,
    discriminatorName?: string,
    options?: IModelOptions,
    resolve: (model: any) => void
}>();

/**
 * Initialize the global database connection
 */
export async function initGlobalConnection(uri: string, environment: string): Promise<Connection> {
    if (!connectionPromise) {
        connectionPromise = new Promise<Connection>((resolve) => {
            console.log(`Initializing global connection for environment: ${environment}`);
            const connection = createConnection(uri, {
                dbName: `lyxa-${environment}-global`,
            });

            connection.once('connected', () => {
                console.log('Global connection successfully established');
                globalConnection = connection;

                // Initialize any pending models with the real connection
                for (const [modelName, { Class, options, resolve }] of pendingModels.entries()) {
                    const model = getModelForClass(Class, {
                        existingConnection: globalConnection,
                        ...options
                    });
                    resolve(model);
                }
                pendingModels.clear();

                // Initialize any pending discriminator models
                for (const [modelName, { baseModel, subClass, discriminatorName, options, resolve }] of pendingDiscriminatorModels.entries()) {
                    const model = getDiscriminatorModelForClass(baseModel, subClass, discriminatorName, {
                        existingConnection: globalConnection,
                        ...options
                    });
                    resolve(model);
                }
                pendingDiscriminatorModels.clear();

                resolve(connection);
            });
        });
    }
    return connectionPromise;
}

/**
 * Creates a Typegoose model that will use the global connection when it's ready.
 * Safe to call during module initialization before initGlobalConnection.
 */
export function createGlobalModel<T extends AnyParamConstructor<any>>(
    Class: T,
    options?: IModelOptions
): ReturnModelType<T> {
    const modelName = options?.schemaOptions?.collection || Class.name;

    // If the connection is already initialized, create the model directly
    if (globalConnection) {
        return getModelForClass(Class, {
            existingConnection: globalConnection,
            ...options
        });
    }

    console.log(`Registering model ${modelName} to be initialized when global connection is ready`);

    // Create a lazy-loaded model instance that will initialize once the connection is ready
    let actualModel: ReturnModelType<T> | null = null;
    let modelReadyPromise: Promise<ReturnModelType<T>> | null = null;

    // Setup the promise that will resolve once the model is ready
    modelReadyPromise = new Promise<ReturnModelType<T>>((resolve) => {
        // Register this model to be initialized when connection is ready
        pendingModels.set(modelName, { Class, options, resolve });
    });

    // Create a proxy that forwards operations to the real model once it's available
    const modelProxy = new Proxy({} as ReturnModelType<T>, {
        get(target, prop, receiver) {
            return async function(...args: any[]) {
                if (!actualModel) {
                    actualModel = await modelReadyPromise!;
                }

                const propValue = (actualModel as any)[prop];
                if (typeof propValue === 'function') {
                    return propValue.apply(actualModel, args);
                }
                return propValue;
            };
        }
    });

    return modelProxy;
}

/**
 * Creates a Typegoose discriminator model that will use the global connection when it's ready.
 * Safe to call during module initialization before initGlobalConnection.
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
    const modelName = discriminatorName || subClass.name;

    // If the connection is already initialized, create the model directly
    if (globalConnection) {
        return getDiscriminatorModelForClass(baseModel, subClass, discriminatorName, {
            existingConnection: globalConnection,
            ...options
        });
    }

    console.log(`Registering discriminator model ${modelName} to be initialized when global connection is ready`);

    // Create a lazy-loaded model instance that will initialize once the connection is ready
    let actualModel: ReturnModelType<Sub> | null = null;
    let modelReadyPromise: Promise<ReturnModelType<Sub>> | null = null;

    // Setup the promise that will resolve once the model is ready
    modelReadyPromise = new Promise<ReturnModelType<Sub>>((resolve) => {
        // Register this discriminator model to be initialized when connection is ready
        pendingDiscriminatorModels.set(modelName, {
            baseModel,
            subClass,
            discriminatorName,
            options,
            resolve
        });
    });

    // Create a proxy that forwards operations to the real model once it's available
    const modelProxy = new Proxy({} as ReturnModelType<Sub>, {
        get(target, prop, receiver) {
            return async function(...args: any[]) {
                if (!actualModel) {
                    actualModel = await modelReadyPromise!;
                }

                const propValue = (actualModel as any)[prop];
                if (typeof propValue === 'function') {
                    return propValue.apply(actualModel, args);
                }
                return propValue;
            };
        }
    });

    return modelProxy;
}
