import { prop, Ref, index, modelOptions, pre, post, Prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { User } from './user.model';
import { Shop } from './shop.model';
import { Order } from './order.model';
import { Admin } from './admin.model';
import { TicketType, TicketStatus, UserRef } from '../../../utilities/enum';
import { Chatroom } from './chat-room.model';
import { DefaultChat } from './default-chat.model';
import { TicketAction } from './ticket-action.model';

@modelOptions({
	schemaOptions: {
		collection: 'tickets',
		timestamps: true,
	},
})
@index({ assignedAgent: 1, status: 1 })
@index({ type: 1, status: 1, priority: 1 })
@index({ client: 1, clientType: 1, status: 1 })
@index({ createdAt: -1 })
@index({ chatroom: 1 })
export class Ticket extends TimeStamps {
	@prop({ required: true, type: String, unique: true })
	public ticketId!: string;

	@prop({ required: true, type: String, enum: TicketType })
	public type!: TicketType;

	@prop({ required: true, type: String, enum: TicketStatus, default: TicketStatus.PENDING })
	public status!: TicketStatus;
 
	@Prop({ ref: () => DefaultChat, required: false })
	public defaultMessage?: Ref<DefaultChat>;

	@prop({ refPath: 'clientType', required: true })
	public client!: Ref<User | Shop>;

	@prop({ required: true, type: String, enum: UserRef })
	public clientType!: UserRef;

	@prop({ ref: () => Order })
	public order?: Ref<Order>;

	@prop({ ref: () => Admin })
	public assignedAgent?: Ref<Admin>;

	@prop({ type: Date })
	public assignedAt?: Date;

	@prop({ type: Number, default: 0 })
	public assignmentAttempts?: number;

	@prop({ ref: () => Chatroom, required: true })
	public chatroom!: Ref<Chatroom>;

	@prop({ type: Date })
	public resolvedAt?: Date;

	@prop({ type: Date })
	public closedAt?: Date;

	@prop({ type: Number })
	public resolutionTimeMinutes?: number;

	@prop({ type: Number, min: 1, max: 5 })
	public customerRating?: number;

	@prop({ type: Number })
	public agentScore?: number;

	@Prop({ ref: () => TicketAction, required: true })
	public action?: Ref<TicketAction>;
}
