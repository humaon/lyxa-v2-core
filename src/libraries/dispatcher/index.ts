import {Service} from "typedi";
import {createTRPCProxyClient, httpBatchLink} from "@trpc/client";
import {AnyRouter} from "@trpc/server";
import {SecretManagerService} from "../secrets";

@Service()
export class MicroServiceDispatcher {
    private _secretService!: SecretManagerService;

    public MicroServiceDispatcher(secretService: SecretManagerService) {
        this._secretService = secretService;
    }

    public async getMicroService<T extends AnyRouter>(serviceName: string) {
        const deploymentURL = await this._secretService.getKey("DEPLOYMENTS_MICROSERVICE_" + serviceName.toUpperCase() + "_ENDPOINT");

        if(!deploymentURL) {
            throw new Error("The request service does not have a configure secret URL");
        }

        // @ts-ignore
        return createTRPCProxyClient<T>({
            links: [
                httpBatchLink({
                    url: deploymentURL,
                }),
            ],
        });
    }
}
