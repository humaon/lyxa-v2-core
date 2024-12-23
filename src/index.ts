import {LibraryManager} from "./libraries";
import {Container} from "typedi";
import mongoose from "mongoose";
import {ConfigurationOptions, ConfigurationService} from "./libraries/configuration";
import {EnvironmentConfigurationType} from "./libraries/configuration/types/EnvironmentConfigurationType";
import {LyxaLogger} from "./libraries/logger";
import {RedisService} from "./libraries/redis";
import {initEventBus, subscribeToEvent} from "./libraries/event";
import {SubscriptionRegistry} from "./libraries/event/registry/SubscriptionRegistry";
import {initGlobalConnection} from "./libraries/mongo";

export { ConfigurationOptions } from "./libraries/configuration";
export { EnvironmentConfigurationType } from "./libraries/configuration/types/EnvironmentConfigurationType";
export {
    initGlobalConnection,
    createGlobalModel,
    createGlobalDiscriminatorModel
} from './libraries/mongo';

export async function bootstrapCore(options?: ConfigurationOptions) {
    try {
        await registerLibraries(options);

        const gracefulShutdown = async () => {
            getLibraries().getLogger().logger.info('Received shutdown signal, shutting down gracefully...');
        };

        process.on('SIGTERM', gracefulShutdown);
        process.on('SIGINT', gracefulShutdown);
        process.on('uncaughtException', (err) => {
            getLibraries().getLogger().logger.error('Uncaught exception, shutting down...', err);
            gracefulShutdown();
        });
    } catch (e) {
        console.error(e);
    }
}
export async function registerLibraries(options?: ConfigurationOptions) {
    // Setup configuration.
    const configurationInstance = new ConfigurationService(options);
    Container.set(ConfigurationService, configurationInstance);

    // Setup redis.
    const redisInstance = new RedisService(configurationInstance.options.redisURL!);
    Container.set(RedisService, redisInstance);

    const mongoUrl = await getLibraries().getSecretsService()
        .getKey("MONGO_URL");

    await mongoose.connect(mongoUrl!, { dbName: `lyxa-${options!.tenet}` });
    mongoose.set('debug', getLibraries().getConfigurationService().options.environment == EnvironmentConfigurationType.DEV);

    await initGlobalConnection(mongoUrl!);

    const loggerInstance = new LyxaLogger(options!.instanceType!, mongoUrl!);
    Container.set(LyxaLogger, loggerInstance);

    // Load subscriptions.
    await initEventBus("amqp://localhost");
    const allSubscriptions = SubscriptionRegistry.getAllSubscriptions();

    const instantiatedServices = new Map<Function, any>();

    for (const { eventId, targetConstructor, methodName } of allSubscriptions) {
        let instance = instantiatedServices.get(targetConstructor);
        if (!instance) {
            instance = Container.get(targetConstructor as any);
            instantiatedServices.set(targetConstructor, instance);
        }

        await subscribeToEvent(eventId, async (payload) => {
            return instance[methodName](payload);
        });
    }
}

export function getLibraries(): LibraryManager {
    return Container.get(LibraryManager)
}
