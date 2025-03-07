import Redis from "ioredis"
import {Service} from "typedi";

@Service()
export class RedisService {
    private _redisClient!: Redis;

    constructor(redisURL: string) {
        this._redisClient = new Redis(redisURL);
        this._redisClient.connect().then(r => console.log("Connected to Redis")).catch(e => console.log(
            "Error whilst connecting to redis: " + e
        ))
    }

    get redisClient(): Redis {
        return this._redisClient;
    }

    public async getCachedObject<T>(key: string): Promise<T | undefined> {
        const usageResponse = await this._redisClient.get(key)

        if(usageResponse != undefined) {
            return JSON.parse(usageResponse) as T
        }

        return undefined;
    }

    public async cacheObject<T>(key: string, object: T, expiry?: number): Promise<boolean> {
        const stringifiedObject = JSON.stringify(object);

        if(expiry) {
            await this._redisClient.setex(key, expiry, stringifiedObject)
        } else {
            await this._redisClient.set(key, stringifiedObject)
        }

        return true;
    }

    public async deleteCachedObject(key: string): Promise<boolean> {
        await this._redisClient.del(key);
        return true;
    }

    public async getCachedObjectByGroup<T>(group: string, key: string): Promise<T | undefined> {
        const usageResponse = await this._redisClient.hget(group, key)

        if(usageResponse != undefined) {
            return JSON.parse(usageResponse) as T
        }

        return undefined;
    }

    public async setCachedObjectByGroup<T>(group: string, key: string, object: T): Promise<boolean> {
        const stringifiedObject = JSON.stringify(object);
        await this._redisClient.hset(group, key, stringifiedObject)

        return true;
    }

    public async deleteCachedObjectByGroup<T>(group: string, key: string): Promise<boolean> {
        await this._redisClient.hdel(group, key)
        return true;
    }

    public sanitizeKey(key: string) {
        return key.replace(/[^\w\s]/gi, '').replace(/\s+/g, '-').toLowerCase();
    }
}
