import { prop, Ref, modelOptions, index } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { User } from './user.model';
import { Admin } from './admin.model';
import { Shop } from './shop.model';
import { MessageSender } from '../../../utilities/enum';
import { Rider } from './rider.model';
import { Chatroom } from './chat-room.model';

@modelOptions({
	schemaOptions: {
		collection: 'messages',
	},
})
@index({ chatroom: 1, createdAt: -1 })
@index({ sender: 1, senderType: 1 })
@index({ isRead: 1, chatroom: 1 })
export class Message extends TimeStamps {
	@prop({ required: true, ref: () => Chatroom })
	public chatroom!: Ref<Chatroom>;

	@prop({ required: true, type: String })
	public content!: string;

	@prop({ required: true, type: String, enum: MessageSender })
	public senderType!: MessageSender;

	@prop({ refPath: 'senderType' })
	public sender!: Ref<User | Admin | Shop | Rider>;

	@prop({ type: Boolean, default: false })
	public isRead?: boolean;

	@prop({ type: Date })
	public readAt?: Date;

	@prop({ type: String })
	public attachmentUrl?: string;

	@prop({ type: String, enum: ['TEXT', 'IMAGE', 'FILE'] })
	public messageType?: string;
}
