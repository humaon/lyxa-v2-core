import { Service } from 'typedi';
import { createTRPCProxyClient, httpBatchLink } from '@trpc/client';
import { AnyRouter } from '@trpc/server';
import { SecretManagerService } from '../secrets';

@Service()
export class MicroServiceDispatcher {
	private _secretService: SecretManagerService;

	constructor(secretService: SecretManagerService) {
		this._secretService = secretService;
	}

	public async getMicroService<T extends AnyRouter>(
		serviceName: string,
		customURL?: string,
		options?: {
			headers?: Record<string, string>;
		}
	) {
		const deploymentURL =
			customURL ??
			(await this._secretService.getKey(
				'DEPLOYMENTS_MICROSERVICE_' + serviceName.toUpperCase() + '_ENDPOINT'
			));

		console.log(deploymentURL, 'deploymentURL--');

		if (!deploymentURL) {
			throw new Error('The requested service does not have a configured secret URL');
		}

		// @ts-ignore
		return createTRPCProxyClient<T>({
			links: [
				httpBatchLink({
					url: deploymentURL,
					headers: async () => options?.headers ?? {},
				}),
			],
			//special http request header that has a token
		});
	}
}
