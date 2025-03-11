import { getModelForClass, modelOptions, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Shop } from './shop.model';
import { MarketingStatus, MarketingType } from '../../../utilities/enum';
import { Duration } from './shared/duration.model';

@modelOptions({ schemaOptions: { collection: 'marketings', discriminatorKey: 'marketingType' } })
export class Marketing extends TimeStamps {
	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: true, type: String, enum: MarketingType })
	public marketingType!: MarketingType;

	@prop({ required: true, type: Boolean })
	public isAppliedByAdmin!: boolean;

	@prop({ required: true, type: Duration })
	public duration!: Duration;

	@prop({ type: String, enum: MarketingStatus, default: MarketingStatus.ACTIVE })
	public status?: MarketingStatus;

	@prop({ type: Date, default: null })
	public pausedAt?: Date | null;
}

export const MarketingModel: ReturnModelType<typeof Marketing> = getModelForClass(Marketing);
