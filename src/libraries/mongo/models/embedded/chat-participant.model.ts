import { prop, Ref } from '@typegoose/typegoose';
import { User } from '../user.model';
import { Admin } from '../admin.model';
import { Shop } from '../shop.model';
import { Rider } from '../rider.model';

export class ChatParticipant {
	@prop({ required: true, refPath: 'type' })
	ref!: Ref<User | Admin | Shop | Rider>;

	@prop({ required: true, enum: ['User', 'Admin', 'Shop', 'Rider'] })
	type!: string;

	@prop({ type: Date, default: () => new Date() })
	joinedAt?: Date;

	@prop({ type: Date })
	lastReadAt?: Date;

	@prop({ type: Boolean, default: true })
	isActive?: boolean;

	@prop({ type: Date })
	leftAt?: Date;
}
