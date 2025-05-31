import { Service, Inject, Container } from 'typedi';
import { RedisService } from '../../redis';
import { SettingModel } from '../../mongo/models';

const redisURL =
	'redis://default:8RCVCiwXRMo6isHgJanL1pE86cRt29YP@redis-12296.fcrce173.eu-west-1-1.ec2.redns.redis-cloud.com:12296';
Container.set(RedisService, new RedisService(redisURL));
const getSettingsKey = (): string => {
	const tenant = process.env.tenant || 'lb';
	const environment = process.env.environment || 'dev';
	return `settings:${tenant}:${environment}`;
};

@Service()
export class CachedSettingsService {
	constructor(@Inject(() => RedisService) private redisService: RedisService) {}

	/**
	 * Get settings from Redis cache or fallback to DB if not found.
	 */
	async getSettings(): Promise<any> {
		const key = getSettingsKey();

		// Try cache first
		const cached = await this.redisService.getCachedObject<any>(key);
		if (cached) return cached;

		// Cache miss — fetch from DB
		const settings = await SettingModel.findOne({}).lean().exec();

		if (!settings) {
			throw new Error('Settings not found');
		}

		// Cache it
		await this.redisService.cacheObject(key, settings);

		return settings;
	}

	/**
	 * Clear cached settings from Redis.
	 */
	async updateSettings(): Promise<string> {
		const key = getSettingsKey();
		await this.redisService.deleteCachedObject(key);
		return 'Settings cache cleared successfully';
	}
}

// Export singleton instance for convenience
export const cachedSettingsService = Container.get(CachedSettingsService);
