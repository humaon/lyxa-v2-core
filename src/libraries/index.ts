import {Container, Service} from "typedi";
import {TwilioService} from "./twilio";
import {LyxaLogger} from "./logger";
import {MicroServiceDispatcher} from "./dispatcher";
import {SecretManagerService} from "./secrets";
import {RedisService} from "./redis";
import {ConfigurationService} from "./configuration";

@Service()
export class LibraryManager {
    public getLogger(): LyxaLogger {
        return Container.get(LyxaLogger);
    }
    public getMicroServiceDispatcher(): MicroServiceDispatcher {
        return Container.get(MicroServiceDispatcher);
    }
    public getTwilioService(): TwilioService {
        return Container.get(TwilioService);
    }
    public getSecretsService(): SecretManagerService {
        return Container.get(SecretManagerService);
    }
    public getRedisService(): RedisService {
        return Container.get(RedisService);
    }
    public getConfigurationService(): ConfigurationService {
        return Container.get(ConfigurationService);
    }
}
