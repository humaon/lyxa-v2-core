import { prop, Ref, index, modelOptions, pre, post } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { User } from './user.model';
import { Shop } from './shop.model';
import { Order } from './order.model';
import { Admin } from './admin.model';
import { TicketType, TicketStatus } from '../../../utilities/enum';
import { Chatroom } from './chat-room.model';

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
@index({ assignedAgent: 1, status: 1 })
@index({ type: 1, status: 1, priority: 1 })
@index({ client: 1, clientType: 1, status: 1 })
@index({ createdAt: -1 })
@index({ ticketId: 1 }, { unique: true })
@index({ chatroom: 1 })
export class Ticket extends TimeStamps {
	@prop({ required: true, type: String, unique: true })
	public ticketId!: string;

	@prop({ required: true, type: String, enum: TicketType })
	public type!: TicketType;

	@prop({ required: true, type: String, enum: TicketStatus, default: TicketStatus.PENDING })
	public status!: TicketStatus;

	@prop({ refPath: 'clientType', required: true })
	public client!: Ref<User | Shop>;

	@prop({ required: true, type: String, enum: ['User', 'Shop'] })
	public clientType!: string;

	@prop({ type: String, required: true })
	public subject!: string;

	@prop({ type: String })
	public description?: string;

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

	@prop({ type: String })
	public customerFeedback?: string;

	@prop({ type: Number })
	public agentScore?: number;

	@prop({ type: [String], default: [] })
	public tags?: string[];
}
