import { prop, Ref } from '@typegoose/typegoose';
import { User } from '../user.model';
import { Admin } from '../admin.model';
import { Shop } from '../shop.model';
import { MessageSender } from '../../../../utilities/enum';

export class TicketMessage {
	@prop({ required: true, type: String })
	public content!: string;

	@prop({ required: true, type: String, enum: MessageSender })
	public senderType!: MessageSender;

	@prop({ refPath: 'senderType' })
	public sender?: Ref<User | Admin | Shop>;

	@prop({ required: true, type: Date, default: Date.now })
	public sentAt!: Date;
}
