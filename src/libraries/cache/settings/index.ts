import { Service, Inject } from 'typedi';
import { RedisService } from '../../redis';
import { SettingModel } from '../../mongo/models';

const getSettingsKey = (): string => {
	const tenant = process.env.tenant || 'lb';
	const environment = process.env.environment || 'dev';
	return `settings:${tenant}:${environment}`;
};

@Service()
export class CachedSettingsService {
	constructor(@Inject(() => RedisService) private readonly redisService: RedisService) {}

	async getSettings(): Promise<any> {
		const key = getSettingsKey();

		const cached = await this.redisService.getCachedObject<any>(key);
		if (cached) return cached;

		const settings = await SettingModel.findOne({}).lean().exec();
		if (!settings) throw new Error('Settings not found');

		await this.redisService.cacheObject(key, settings);
		return settings;
	}

	async updateSettings(): Promise<string> {
		const key = getSettingsKey();
		console.log(key);
		await this.redisService.deleteCachedObject(key);
		return 'Settings cache cleared successfully';
	}
}
