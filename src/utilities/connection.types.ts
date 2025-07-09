import { mongoose } from '@typegoose/typegoose';
import { UserRef } from './enum';

export interface ConnectionInfo {
	clientId: mongoose.Types.ObjectId;
	entityType: UserRef;
	emitter: (data: any) => void;
	connectedAt: Date;
	instanceId: string;
}