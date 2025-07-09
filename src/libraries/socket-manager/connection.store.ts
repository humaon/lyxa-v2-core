import { Service, Container } from 'typedi';
import { ConnectionInfo } from '../../utilities/connection.types';

@Service()
export class ConnectionStore {
	private connections: Map<string, ConnectionInfo> = new Map();
	private entityConnections: Map<string, string[]> = new Map();

	add(contextId: string, info: ConnectionInfo) {
		this.connections.set(contextId, info);

		const clientId = info.clientId.toString();
		if (!this.entityConnections.has(clientId)) {
			this.entityConnections.set(clientId, []);
		}

		const contexts = this.entityConnections.get(clientId)!;
		if (!contexts.includes(contextId)) contexts.push(contextId);
	}

	remove(contextId: string): void {
		const info = this.connections.get(contextId);
		if (!info) return;

		const clientId = info.clientId.toString();
		this.connections.delete(contextId);

		const updated = (this.entityConnections.get(clientId) || []).filter(id => id !== contextId);
		if (updated.length === 0) {
			this.entityConnections.delete(clientId);
		} else {
			this.entityConnections.set(clientId, updated);
		}
	}

	getByContext(contextId: string): ConnectionInfo | undefined {
		return this.connections.get(contextId);
	}

	getContextsByClientId(clientIdStr: string): string[] {
		return this.entityConnections.get(clientIdStr) || [];
	}

	getAll(): Map<string, ConnectionInfo> {
		return new Map(this.connections);
	}

	clear(): void {
		this.connections.clear();
		this.entityConnections.clear();
	}
}

export const connectionStore = Container.get(ConnectionStore);
