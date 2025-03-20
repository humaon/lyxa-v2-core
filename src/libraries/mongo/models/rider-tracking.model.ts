import { modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Rider } from './rider.model';

@modelOptions({ schemaOptions: { collection: 'riderTrackings', timestamps: true } })
export class RiderTracking extends TimeStamps {
	@prop({ required: true, ref: () => Rider })
	public rider!: Ref<Rider>;

	@prop({ type: Number })
	public latitude?: number;

	@prop({ type: Number })
	public longitude?: number;

	@prop({ type: String })
	public status?: string;

	@prop({ type: Date })
	public time?: Date;
}
