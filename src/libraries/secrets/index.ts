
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
                client_id: "107840895824406590900",
                private_key_id: "ece1ebdfde57414700f23f1f4014f5e83d4f7644",
                type: "service_account",
                universe_domain: "googleapis.com",
                projectId: "for-poc-325210",
                private_key: "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDPTk9M5nCDYJhC\nLuyP+gqBXIHPrXegygco5tB50Y7Q9s/f4hm+xp/usYy5UCYyFVNjZ2mdjWQcr3Ta\nT3GZV9OiHej8ejveY0iyFBi0IlfGNm9blYlOIyQT4i6MoevNul7u4EQL8bid/sp/\nJ/XPNC+Jnk8Ke2G9FdfDYs+1O6Nf37HuPUmMwLAzcyl+k1v9UzInrgNPj+nactY7\nEPCVSM6XcZI3UL86n574iQBvUXsMpUt3csYVOxPap1Vd1TBEo1k85jZepMvaXHoK\nJUwQT7p1F1D0weVKJ1BjwQgmADZWfUKdwRyS8zFPbUGeptlA2XlxyVMasGzCCMi4\n6jzJGC81AgMBAAECggEAXoaLnDn7Fbym0I7K6T+PKLtAqaykPpnAOAM/DjzijR/t\nW12idZ3l8RXeX+VO9UlKE6pkuyVsf7P1aVIOL2ifpG1U/kLSJ65HyINnXEPImCXc\nEvuVdx6I5dQde5ydg9o2TV/PR0756njyZpaW+9sEzhB0ZAgsYeai0oGsyiuebCkm\nqlOnf5DO/kWlNvf8yZ7GMEa0WBYyan4O7YcVF13c7oM19XZfvw+lliU/geOwVNW5\nEfSn91UWIEMB60Q5XKHg11LAvbq8mvcHD+6ujeoPMfoZJrHZj5ucBP5auyRNFCUM\nWE2IILLpgdhDfE5I323xHIyMblMSc1OOkZzjhuNYRQKBgQDuEa/jMqEDu7ZpDo/g\nf+M4Qmmyh1WIjnORwqbf8INi5oN1NoIv6tcJ++COAWcBpyerW9aknLRMX9FXrNH5\nAPyRvHQt2IpRCqjdcEr2b3VwZmcjRVbpsISwqE0RBvXSXOnvbDzZ53bC70anL5OY\n7UYwOotbQXpcEGC57wy8G+VVlwKBgQDe63bcubV1W2+WPbdtzb7tzIS5PPz19U5i\n5PjVQ4E34FH0ZBnk2v1fjtVxR72mrzCg2xz72rWgdsHJ/1QZAfw+4troJV9LI9SG\nYRMeh86NSfNObdkY+LmCSH4eiFe83kFLUUzhnYE6DU/17i6T4V+ofawToasu3wag\nf7LzT2BzEwKBgQDlVD5lktDOQtWtj+yC607bVAZzhrCbUfX8FFEh6ZL3A2zgzXhN\nZmBtaqfew3URf47UICy894MrCyYi2gSOZCfoz2vu+egLt0QBw/lCOQ4dD1gM/u+B\nP5wifI14eIb2dLCZBV/83F5n24zo4gjBSNfS/6Jcbs/KvbAfjCptTkX10wKBgDxb\nwy5WtlRVcqxaf50ilWzr8I/7fH7YceYDG4EbKxTHD0m+BOjbhrlmAlMO2sIUM3WK\nfpmPCZiuLyCTmuC+kd8xK5ap79h3libgh/2/ReUpvdBhm+PQDOLC4CtCPYdtIn7T\nP57jN8dRLXJokIIIBw+nH32dS62AQ9oXWYvZ1UKzAoGBAOWOSphZMnPlLeLN54/4\nwKPI+D6G1JhzqQrUf8Z99J7m3r3ya+0ug5gRGQCoSRfqz9o87+fLCdSdc38L+j4T\nBnuwIcY6n4LF+3yAPIF1rnrIBFRqzPta7epYPXHtUTvWOkEkKzNmsFVCZKF7nQjS\ns/ucyyfUssPsTznYW3gXf3To\n-----END PRIVATE KEY-----\n",
                client_email: "lyxa-core@for-poc-325210.iam.gserviceaccount.com"
            }
        })
    }

    public async getKey(key: string): Promise<string | undefined> {
        const environmentTransformedKey = this._configurationService.options.environment + "_" + key;

        console.log("Attempting to fetch the following secret key: " + environmentTransformedKey);

        try {
            const data = await this._redisManager.getCachedObjectByGroup<string>(this._configurationService.options.environment + "_KEYS", key)

            if(data != undefined) {
                return data
            }

            const [accessResponse] = await this._client.accessSecretVersion({
                name: "projects/899369746265/secrets/" + environmentTransformedKey + "/versions/latest",
            })

            const val = accessResponse.payload!.data!.toString()
            await this.setKey(key, val);

            return val
        } catch (e) {
            console.error(e);
        }
    }

    public async setKey(key: string, value: string): Promise<string> {
        await this._redisManager.setCachedObjectByGroup<string>(this._configurationService.options.environment + "_KEYS", key, value)
        return value
    }

}
