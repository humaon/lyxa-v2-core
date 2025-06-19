import mongoose, { Connection, createConnection } from 'mongoose';
import { getDiscriminatorModelForClass, getModelForClass, ReturnModelType } from '@typegoose/typegoose';
import { AnyParamConstructor, IModelOptions } from '@typegoose/typegoose/lib/types';
import { applySoftDeletePlugin } from './plugins/soft-delete-plugin';

// Apply the soft delete plugin globally before any connections or models
applySoftDeletePlugin();

// Track connection status
let globalConnection: Connection | undefined;
let connectionPromise: Promise<Connection> | null = null;
let pendingModels = new Map<
	string,
	{
		Class: AnyParamConstructor<any>;
		options?: IModelOptions;
		resolve: (model: any) => void;
	}
>();

let pendingDiscriminatorModels = new Map<
	string,
	{
		baseModelPromise: Promise<any>; // Store the promise for the base model
		subClass: AnyParamConstructor<any>;
		discriminatorName?: string;
		options?: IModelOptions;
		resolve: (model: any) => void;
	}
>();

/**
 * Initialize the global database connection
 */
export async function initGlobalConnection(uri: string, environment: string): Promise<Connection> {
	if (!connectionPromise) {
		connectionPromise = new Promise<Connection>(resolve => {
			console.log(`Initializing global connection for environment: ${environment}`);
			const connection = createConnection(uri, {
				dbName: `lyxa-${environment}-global`,
			});

			connection.once('connected', async () => {
				console.log('Global connection successfully established');
				globalConnection = connection;

				// Initialize any pending models with the real connection
				for (const [modelName, { Class, options, resolve }] of pendingModels.entries()) {
					const model = getModelForClass(Class, {
						existingConnection: globalConnection,
						...options,
					});
					resolve(model);
				}
				pendingModels.clear();

				// Initialize any pending discriminator models
				// Process discriminators sequentially to ensure dependencies are resolved
				for (const [
					modelName,
					{ baseModelPromise, subClass, discriminatorName, options, resolve },
				] of pendingDiscriminatorModels.entries()) {
					try {
						// Await the base model to be fully resolved
						const actualBaseModel = await baseModelPromise;

						// Create the discriminator model with the actual base model
						const model = getDiscriminatorModelForClass(actualBaseModel, subClass, discriminatorName, {
							existingConnection: globalConnection,
							...options,
						});
						resolve(model);
					} catch (error) {
						console.error(`Failed to create discriminator model ${modelName}:`, error);
						// Resolve with error to unblock the promise chain
						resolve(Promise.reject(error));
					}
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
			...options,
		});
	}

	console.log(`Registering model ${modelName} to be initialized when global connection is ready`);

	// Create a lazy-loaded model instance that will initialize once the connection is ready
	let actualModel: ReturnModelType<T> | null = null;
	let modelReadyPromise: Promise<ReturnModelType<T>>;

	// Setup the promise that will resolve once the model is ready
	modelReadyPromise = new Promise<ReturnModelType<T>>(resolve => {
		// Register this model to be initialized when connection is ready
		pendingModels.set(modelName, { Class, options, resolve });
	});

	// Create a proxy that forwards operations to the real model once it's available
	const modelProxy = new Proxy({} as ReturnModelType<T>, {
		get(target, prop, receiver) {
			// Handle special case for 'then' to make the proxy thenable
			if (prop === 'then') {
				return modelReadyPromise.then.bind(modelReadyPromise);
			}

			// Handle Symbol properties and other non-string properties
			if (typeof prop === 'symbol' || typeof prop === 'number') {
				return async function (...args: any[]) {
					if (!actualModel) {
						actualModel = await modelReadyPromise;
					}
					return (actualModel as any)[prop];
				};
			}

			// For method calls, we need to preserve the context and chaining
			return function (this: any, ...args: any[]) {
				// Return a promise that resolves to the method call result
				return (async () => {
					if (!actualModel) {
						actualModel = await modelReadyPromise;
					}

					const propValue = (actualModel as any)[prop];
					if (typeof propValue === 'function') {
						const result = propValue.apply(actualModel, args);

						// If the result is a Mongoose Query or similar chainable object,
						// we need to wrap it in a proxy to handle further chaining
						if (result && typeof result === 'object' && typeof result.then !== 'function') {
							// Check if it's a Mongoose Query-like object (has common query methods)
							const queryMethods = ['sort', 'limit', 'skip', 'populate', 'select', 'lean', 'exec'];
							const isQueryLike = queryMethods.some(method => typeof result[method] === 'function');

							if (isQueryLike) {
								// Return the query object directly - no need to proxy it
								return result;
							}
						}

						return result;
					}
					return propValue;
				})();
			};
		},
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
	options?: IModelOptions
): ReturnModelType<Sub> {
	const modelName = discriminatorName || subClass.name;

	// If the connection is already initialized, create the model directly
	if (globalConnection) {
		// Ensure baseModel is fully resolved if it's a promise or proxy
		if (baseModel instanceof Promise || (baseModel as any).then) {
			// Create a new promise that will resolve with the discriminator model
			const discriminatorPromise = (async () => {
				const resolvedBaseModel = await baseModel;
				return getDiscriminatorModelForClass(resolvedBaseModel, subClass, discriminatorName, {
					existingConnection: globalConnection,
					...options,
				});
			})();

			// Return a proxy that will await the discriminator model
			return createProxyForPromise(discriminatorPromise);
		}

		// If baseModel is not a promise, create the discriminator directly
		return getDiscriminatorModelForClass(baseModel, subClass, discriminatorName, {
			existingConnection: globalConnection,
			...options,
		});
	}

	console.log(
		`Registering discriminator model ${modelName} to be initialized when global connection is ready`
	);

	// Create a lazy-loaded model instance that will initialize once the connection is ready
	let actualModel: ReturnModelType<Sub> | null = null;
	let modelReadyPromise: Promise<ReturnModelType<Sub>>;

	// Handle the case where baseModel might be a proxy or promise
	let baseModelPromise: Promise<any>;
	if (baseModel instanceof Promise || (baseModel as any).then) {
		baseModelPromise = Promise.resolve(baseModel);
	} else {
		baseModelPromise = Promise.resolve(baseModel);
	}

	// Setup the promise that will resolve once the model is ready
	modelReadyPromise = new Promise<ReturnModelType<Sub>>(resolve => {
		// Register this discriminator model to be initialized when connection is ready
		pendingDiscriminatorModels.set(modelName, {
			baseModelPromise,
			subClass,
			discriminatorName,
			options,
			resolve,
		});
	});

	return createProxyForPromise(modelReadyPromise);
}

/**
 * Helper function to create a proxy for a promise that will resolve to a model
 */
function createProxyForPromise<T extends object>(promise: Promise<T>): T {
	let resolvedValue: T | null = null;

	return new Proxy({} as T, {
		get(target, prop, receiver) {
			// Handle special case for 'then' to make the proxy thenable
			if (prop === 'then') {
				return promise.then.bind(promise);
			}

			// Handle Symbol properties and other non-string properties
			if (typeof prop === 'symbol' || typeof prop === 'number') {
				return async function (...args: any[]) {
					if (!resolvedValue) {
						resolvedValue = await promise;
					}
					return (resolvedValue as any)[prop];
				};
			}

			return function (this: any, ...args: any[]) {
				return (async () => {
					if (!resolvedValue) {
						resolvedValue = await promise;
					}

					const propValue = (resolvedValue as any)[prop];
					if (typeof propValue === 'function') {
						const result = propValue.apply(resolvedValue, args);

						// If the result is a Mongoose Query or similar chainable object,
						// return it directly to preserve chaining
						if (result && typeof result === 'object' && typeof result.then !== 'function') {
							const queryMethods = ['sort', 'limit', 'skip', 'populate', 'select', 'lean', 'exec'];
							const isQueryLike = queryMethods.some(method => typeof result[method] === 'function');

							if (isQueryLike) {
								return result;
							}
						}

						return result;
					}
					return propValue;
				})();
			};
		},
	});
}
