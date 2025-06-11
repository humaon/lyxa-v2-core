import { prop, Ref } from '@typegoose/typegoose';
import { User } from '../user.model';
import { Admin } from '../admin.model';
import { Shop } from '../shop.model';
import { MessageSender } from '../../../../utilities/enum';

export class TicketMessage {
	@prop({ required: true, type: String })
	public content!: string;

	@prop({ required: true, type: String, enum: MessageSender })
	public sender!: MessageSender;

	@prop({ ref: () => User })
	public senderUser?: Ref<User>;

	@prop({ ref: () => Admin })
	public senderAgent?: Ref<Admin>;

	@prop({ ref: () => Shop })
	public senderShop?: Ref<Shop>;

	@prop({ required: true, type: Date, default: Date.now })
	public sentAt!: Date;
}
