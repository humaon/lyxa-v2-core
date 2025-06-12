import { prop, Ref, modelOptions, index } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Ticket } from './ticket.model';
import { Order } from './order.model';
import { ChatParticipant } from './embedded/chat-participant.model';
import { ChatroomType } from '../../../utilities/enum';

@modelOptions({
	schemaOptions: {
		collection: 'chatrooms',
		timestamps: true,
	},
})
@index({ type: 1, isActive: 1 })
@index({ 'participants.ref': 1, 'participants.type': 1 })
@index({ ticket: 1 })
@index({ order: 1 })
@index({ createdAt: -1 })
@index({ lastMessageAt: -1 })
@index({ lastMessageAt: -1, isActive: 1 })
@index({ messageCount: -1 })
@index({ 'participants.lastReadAt': 1 })
export class Chatroom extends TimeStamps {
	@prop({ enum: ChatroomType, required: true })
	type!: ChatroomType;

	@prop({ type: () => [ChatParticipant], required: true })
	participants!: ChatParticipant[];

	@prop({ ref: () => Ticket })
	ticket?: Ref<Ticket>;

	@prop({ ref: () => Order })
	order?: Ref<Order>; // For user-rider chats

	@prop({ type: Boolean, default: true })
	isActive?: boolean;

	@prop({ type: Date })
	lastMessageAt?: Date;

	@prop({ type: Number, default: 0 })
	messageCount?: number;

	@prop({ type: Number, default: 0 })
	unreadCount?: number;
}
