import { modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Rider } from './rider.model';

@modelOptions({ schemaOptions: { collection: 'riderTimeouts', timestamps: true } })
export class RiderTimeout extends TimeStamps {
	@prop({ required: true, ref: () => Rider })
	public rider!: Ref<Rider>;

	@prop({ type: Date })
	public Date?: Date;

	@prop({ type: Date })
	public timeIn?: Date;

	@prop({ type: Date })
	public timeOut?: Date;

	@prop({ type: Number, default: 0 })
	public activeTotal?: number;
}
