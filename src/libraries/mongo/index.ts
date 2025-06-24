import mongoose, { Connection, createConnection } from 'mongoose';
import { applySoftDeletePlugin } from './plugins/soft-delete-plugin';
import {initializeGlobalModels} from "./models";

// Apply the soft delete plugin globally before any connections or models
applySoftDeletePlugin();

// Track connection status
let globalConnection: Connection | undefined;
let connectionPromise: Promise<Connection> | null = null;

/**
 * Initialize the global database connection and create all global models
 */
export async function initGlobalConnection(uri: string, environment: string): Promise<Connection> {
	if (!connectionPromise) {
		connectionPromise = new Promise<Connection>(async (resolve, reject) => {
			try {
				console.log(`Initializing global connection for environment: ${environment}`);
				const connection = createConnection(uri, {
					dbName: `lyxa-${environment}-global`,
				});

				await new Promise<void>((connectResolve, connectReject) => {
					connection.once('connected', () => {
						console.log('Global connection successfully established');
						globalConnection = connection;
						connectResolve();
					});
					connection.once('error', connectReject);
				});

				initializeGlobalModels(globalConnection);

				resolve(connection);
			} catch (error) {
				reject(error);
			}
		});
	}
	return connectionPromise;
}

/**
 * Check if the global connection is initialized
 */
export function isGlobalConnectionInitialized(): boolean {
	return !!globalConnection;
}

/**
 * Get the global connection (throws if not initialized)
 */
export function getGlobalConnection(): Connection {
	if (!globalConnection) {
		throw new Error('Global connection not initialized. Call initGlobalConnection() first.');
	}
	return globalConnection;
}
