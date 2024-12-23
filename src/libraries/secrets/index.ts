
import {SecretManagerServiceClient} from "@google-cloud/secret-manager";
import {Service} from "typedi";
import {RedisService} from "../redis";
import {ConfigurationService} from "../configuration";

@Service()
export class SecretManagerService {
    private _configurationService!: ConfigurationService;
    private _redisManager!: RedisService;
    private _client!: SecretManagerServiceClient;

    constructor(configurationService: ConfigurationService, redisManager: RedisService) {
        this._configurationService = configurationService;
        this._redisManager = redisManager;
        this._client = new SecretManagerServiceClient({
            credentials: {
                projectId: "",
                private_key: "",
                client_email: ""
            }
        })
    }

    public async getKey(key: string): Promise<string | undefined> {
        const environmentTransformedKey = this._configurationService.options.environment + "_" + key;

        try {
            const data = await this._redisManager.getCachedObjectByGroup<string>(this._configurationService.options.environment + "_KEYS", key)

            if(data != undefined) {
                return data
            }

            const [accessResponse] = await this._client.accessSecretVersion({
                name: "projects/312948262281/secrets/" + environmentTransformedKey + "/versions/latest",
            })

            const val = accessResponse.payload!.data!.toString()
            await this.setKey(key, val);

            return val
        } catch (e) {

        }
    }

    public async setKey(key: string, value: string): Promise<string> {
        await this._redisManager.setCachedObjectByGroup<string>(this._configurationService.options.environment + "_KEYS", key, value)
        return value
    }

}
