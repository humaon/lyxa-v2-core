import {LibraryManager} from "./libraries";
import {Container} from "typedi";
import mongoose from "mongoose";
import {ConfigurationOptions, ConfigurationService} from "./libraries/configuration";
import {EnvironmentConfigurationType} from "./libraries/configuration/types/EnvironmentConfigurationType";
import {LyxaLogger} from "./libraries/logger";
import {RedisService} from "./libraries/redis";
import {initGlobalConnection} from "./libraries/mongo";
import {SecretManagerService} from "./libraries/secrets";
import {MicroServiceDispatcher} from "./libraries/dispatcher";
import {TwilioService} from "./libraries/twilio";
import {FirebaseService} from "./libraries/firebase";
import {initEventBus, subscribeToEvent} from "./libraries/event";
import {SubscriptionRegistry} from "./libraries/event/registry/SubscriptionRegistry";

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

        getLibraries().getLogger().logger.info("Successfully bootstrapped lyxa-core.");

        const gracefulShutdown = async () => {
            getLibraries().getLogger().logger.info('Received shutdown signal, shutting down gracefully...');
        };

        process.on('SIGTERM', gracefulShutdown);
        process.on('SIGINT', gracefulShutdown);
        process.on('uncaughtException', (err) => {
            getLibraries().getLogger().logger.error('Uncaught exception, shutting down...', err);
            gracefulShutdown();
        });

        console.log("Created hooks.");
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

    // Setup secret
    const secretInstance = new SecretManagerService(configurationInstance, redisInstance);
    Container.set(SecretManagerService, secretInstance);

    const mongoUrl = await getLibraries().getSecretsService()
        .getKey("MONGO_URL");

    await mongoose.connect(mongoUrl!, { dbName: `lyxa-${options!.environment}-${options!.tenet}` });
    mongoose.set('debug', getLibraries().getConfigurationService().options.environment == EnvironmentConfigurationType.DEV);

    await initGlobalConnection(mongoUrl!, options!.environment);

    // Setup logger
    const loggerInstance = new LyxaLogger(options!.instanceType!, mongoUrl!);
    Container.set(LyxaLogger, loggerInstance);

    // Setup firebase
    const firebaseInstance = new FirebaseService(configurationInstance!);
    Container.set(FirebaseService, firebaseInstance);

    // Setup microservice dispatcher
    const microserviceDispatcherInstance = new MicroServiceDispatcher(secretInstance);
    Container.set(MicroServiceDispatcher, microserviceDispatcherInstance);


    // Setup twilio
    const twilioServiceInstance = new TwilioService();
    Container.set(TwilioService, twilioServiceInstance);

    console.log("Initialized everything");

    await initEventBus("amqps://vgyuplrd:wto6vUYnb4zeBI5lntKT4gj7rT8n1vwg@dog.lmq.cloudamqp.com/vgyuplrd");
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

bootstrapCore({environment: EnvironmentConfigurationType.DEV, instanceType: "attemptedStartup"}).then(async f => {
    console.log("Started up.")
})
