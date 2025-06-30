// lyxa-core/libraries/bullmq/BullMQService.ts

import { Service, Inject } from 'typedi';
import { Queue, Worker, Job, QueueOptions, WorkerOptions } from 'bullmq';
import { RedisService } from '../redis/index';

@Service()
export class BullMQService {
	private connection: QueueOptions;

	constructor(@Inject(() => RedisService) private redisService: RedisService) {
		this.connection = { connection: this.redisService.redisClient };
	}

	/**
	 * Creates a new queue.
	 */
	public createQueue(queueName: string): Queue {
		return new Queue(queueName, this.connection);
	}

	/**
	 * Creates a worker to process jobs from a given queue.
	 */
	public createWorker<T>(
		queueName: string,
		processor: (job: Job<T>) => Promise<void>,
		options?: WorkerOptions
	): Worker {
		return new Worker(queueName, processor, {
			...this.connection,
			...options,
		});
	}
}
