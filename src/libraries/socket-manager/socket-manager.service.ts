import { Service, Inject, Container } from 'typedi';
import { ConnectionStore } from './connection.store';
import { mongoose } from '@typegoose/typegoose';
import { UserRef } from '../../utilities/enum';
import { ConnectionInfo } from '../../utilities/connection.types';
import { Observer } from '@trpc/server/observable';

@Service()
export class SocketManager {
	private readonly store: ConnectionStore;
	private readonly instanceId = `instance-${process.pid}-${Date.now()}`;

	constructor(@Inject(() => ConnectionStore) store: ConnectionStore) {
		this.store = store;
	}

	public subscribeUser(
		userId: mongoose.Types.ObjectId,
		userType: UserRef,
		emit: Observer<unknown, unknown>
	): { cleanup: () => void } {
		const contextId = `${userId}-${Date.now()}-${Math.random()}`;
		this.addConnection(contextId, userId, userType, emit.next.bind(emit));

		return {
			cleanup: () => {
				this.removeConnection(contextId);
			},
		};
	}

	private addConnection(
		contextId: string,
		clientId: mongoose.Types.ObjectId,
		entityType: UserRef,
		emitter: (data: any) => void
	): void {
		this.store.remove(contextId);
		this.store.add(contextId, {
			clientId,
			entityType,
			emitter,
			connectedAt: new Date(),
			instanceId: this.instanceId,
		});
	}

	private removeConnection(contextId: string): void {
		this.store.remove(contextId);
	}

	public async sendToClient(
		clientIds: mongoose.Types.ObjectId[],
		event: string,
		data: any
	): Promise<{ successCount: number; failedClientIds: string[] }> {
		let successCount = 0;
		const failedClientIds: string[] = [];

		const message = {
			type: event,
			data,
			timestamp: new Date().toISOString(),
		};

		for (const clientId of clientIds) {
			const clientIdStr = clientId.toString();
			const contexts = this.store.getContextsByClientId(clientIdStr);

			let sent = false;
			for (const ctx of contexts) {
				const connection = this.store.getByContext(ctx);
				if (connection && typeof connection.emitter === 'function') {
					try {
						connection.emitter(message);
						sent = true;
					} catch {
						this.store.remove(ctx);
					}
				}
			}

			if (sent) successCount++;
			else failedClientIds.push(clientIdStr);
		}

		return { successCount, failedClientIds };
	}

	public getAllConnections(): Map<string, ConnectionInfo> {
		return this.store.getAll();
	}

	public getInstanceId(): string {
		return this.instanceId;
	}

	public async cleanup(): Promise<void> {
		this.store.clear();
	}
}

export const socketManager = Container.get(SocketManager);
