import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Admin } from './admin.model';
import { prop, Ref, modelOptions, index } from '@typegoose/typegoose';

@modelOptions({
	schemaOptions: {
		collection: 'agent-performance',
	},
})
@index({ admin: 1 }, { unique: true })
@index({ totalScore: -1 })
export class AgentPerformance extends TimeStamps {
	@prop({ ref: () => Admin, required: true, unique: true })
	public admin!: Ref<Admin>;

	@prop({ type: Number, default: 0, min: 0 })
	public totalTicketsOngoing: number = 0;

	@prop({ type: Number, default: 0, min: 0 })
	public totalTicketsResolved: number = 0;

	@prop({ type: Number, default: 0, min: 0 })
	public totalTicketsAccepted: number = 0;

	@prop({ type: Number, default: 0, min: 0 })
	public totalTicketsResolvedTime: number = 0;

	@prop({ type: Number, default: 0, min: 0 })
	public totalTicketsAcceptedTime: number = 0;

	@prop({ type: Number, default: 0, min: 0, max: 100 })
	public totalScore: number = 0;

	@prop({ type: Date })
	public lastCalculatedAt?: Date;
}
