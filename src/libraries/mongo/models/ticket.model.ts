import { prop, Ref, index, modelOptions, pre } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { User } from './user.model';
import { Shop } from './shop.model';
import { Order } from './order.model';
import { Admin } from './admin.model';
import { TicketMessage } from './embedded/ticket-message.model';
import { TicketType, TicketStatus, MessageSender } from '../../../utilities/enum';

@pre<Ticket>('save', async function (next) {
	if (this.isNew && !this.ticketId) {
		const { CounterModel } = await import('.');

		try {
			const counter = await CounterModel.findOneAndUpdate(
				{ counterType: 'ticket' },
				{ $inc: { value: 1 } },
				{ new: true, upsert: true }
			);

			const currentDate = new Date().toISOString().slice(0, 10).replace(/-/g, '');
			this.ticketId = `TKT-${currentDate}-${String(counter.value).padStart(4, '0')}`;
		} catch (error) {
			return next(error as Error);
		}
	}
	next();
})
@modelOptions({
	schemaOptions: {
		collection: 'tickets',
		timestamps: true,
	},
})
@index({ ticketId: 1 }, { unique: true })
@index({ assignedAgent: 1, status: 1 })
@index({ type: 1, status: 1 })
@index({ user: 1, type: 1, status: 1 })
@index({ shop: 1, type: 1, status: 1 })
@index({ order: 1 })
@index({ createdAt: -1 })
@index({ status: 1, createdAt: -1 })
export class Ticket extends TimeStamps {
	@prop({ required: true, type: String, unique: true })
	public ticketId!: string;

	@prop({ required: true, type: String })
	public subject!: string;

	@prop({ required: true, type: String })
	public description!: string;

	@prop({ required: true, type: String, enum: TicketType })
	public type!: TicketType;

	@prop({ required: true, type: String, enum: TicketStatus, default: TicketStatus.PENDING })
	public status!: TicketStatus;

	@prop({ ref: () => User })
	public user?: Ref<User>;

	@prop({ ref: () => Shop })
	public shop?: Ref<Shop>;

	@prop({ ref: () => Order })
	public order?: Ref<Order>;

	@prop({ ref: () => Admin })
	public assignedAgent?: Ref<Admin>;

	@prop({ type: Date })
	public assignedAt?: Date;

	@prop({ type: Number, default: 0 })
	public assignmentAttempts?: number;

	@prop({ type: () => [String], ref: () => Admin, default: [] })
	public rejectedByAgents?: Ref<Admin>[];

	@prop({ type: () => [String], ref: () => Admin, default: [] })
	public sentToAgents?: Ref<Admin>[]; // TODO: review with team

	@prop({ type: () => [TicketMessage], default: [] })
	public messages?: TicketMessage[];

	@prop({ type: String })
	public lastMessage?: string;

	@prop({ type: Date })
	public lastMessageAt?: Date;

	@prop({ type: String, enum: MessageSender })
	public lastMessageBy?: MessageSender;

	@prop({ type: Date })
	public resolvedAt?: Date;

	@prop({ type: Number })
	public resolutionTimeMinutes?: number;

	@prop({ type: Number, min: 1, max: 5 })
	public customerRating?: number;

	@prop({ type: String })
	public customerFeedback?: string;

	@prop({ type: Number, default: 0 })
	public totalMessages?: number;

	@prop({ type: Number, default: 0 })
	public agentMessages?: number;

	@prop({ type: Number, default: 0 })
	public userMessages?: number;

	@prop({ type: Number })
	public agentScore?: number;
}
