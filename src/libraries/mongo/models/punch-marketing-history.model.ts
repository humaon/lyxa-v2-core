import { modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { CoreUser } from './core-user.model';
import { PunchMarketing } from './providers/punch-marketing.model';
import { Shop } from './shop.model';

@modelOptions({ schemaOptions: { collection: 'punchMarketingHistories' } })
export class PunchMarketingHistory extends TimeStamps {
	@prop({ required: true, ref: () => CoreUser })
	public user!: Ref<CoreUser>;

	@prop({ required: true, ref: () => PunchMarketing })
	public marketing!: Ref<PunchMarketing>;

	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ type: Number, default: 1 })
	public completedOrders!: number;

	@prop({ type: Date })
	public expiryDate!: Date;
}
