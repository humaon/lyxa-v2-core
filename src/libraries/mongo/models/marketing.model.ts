import { Index, modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { MarketingStatus, MarketingType } from '../../../utilities/enum';
import { Duration } from './shared/duration.model';
import { Shop } from './shop.model';

@modelOptions({
	schemaOptions: {
		collection: 'marketings',
		discriminatorKey: 'marketingType',
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
		id: false,
	},
})
@Index({ shop: 1, status: 1, duration: 1, deletedAt: 1 })
export class Marketing extends TimeStamps {
	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: true, type: String, enum: MarketingType })
	public marketingType!: MarketingType;

	@prop({ required: true, type: Boolean })
	public isAppliedByCompany!: boolean;

	@prop({ required: true, type: Duration })
	public duration!: Duration;

	@prop({
		type: String,
		enum: MarketingStatus,
		default: MarketingStatus.ACTIVE,
	})
	public status?: MarketingStatus;

	@prop({ type: Date, default: null })
	public pausedAt?: Date | null;
}
