import { Container, Service } from 'typedi';
import { TwilioService } from './twilio';
import { LyxaLogger } from './logger';
import { MicroServiceDispatcher } from './dispatcher';
import { SecretManagerService } from './secrets';
import { RedisService } from './redis';
import { ConfigurationService } from './configuration';
import { UploadService } from './upload';
import { FirebaseService } from './firebase';
import { TokenRepository } from './auth/repository';
import { MapService } from './map';
import { CachedSettingsService } from './cache/settings';
import { FCMService, FCMServiceForRider, FCMServiceForShop, FCMServiceForUser } from './firebase/fcmService';
import { BullMQService } from './bullmq/bull-mq-service';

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
	public getFirebaseService(): FirebaseService {
		return Container.get(FirebaseService);
	}
	public getAuthTokenRepository(): TokenRepository {
		return Container.get(TokenRepository);
	}
	public getGlobalUploadService(): UploadService {
		return new UploadService();
	}
	public getTenetUploadService(): UploadService {
		return new UploadService('lyxa-' + this.getConfigurationService().options.tenet);
	}
	public getMapService(): MapService {
		return Container.get(MapService);
	}
	public getCachedSettingsService(): CachedSettingsService {
		return Container.get(CachedSettingsService);
	}
	public getFCMService(): FCMService {
		return Container.get(FCMService);
	}
	public getFCMServiceForUser(): FCMService {
		return Container.get(FCMServiceForUser);
	}
	public getFCMServiceForRider(): FCMService {
		return Container.get(FCMServiceForRider);
	}
	public getFCMServiceForShop(): FCMService {
		return Container.get(FCMServiceForShop);
	}
	public getBullMQService(): BullMQService {
		return Container.get(BullMQService);
	}
}
