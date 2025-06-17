import { modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { PunchMarketing } from './providers/punch-marketing.model';
import { Shop } from './shop.model';
import { User } from './user.model';
import { ValueType } from '../../../utilities/enum';

@modelOptions({ schemaOptions: { collection: 'punchMarketingHistories' } })
export class PunchMarketingHistory extends TimeStamps {
	@prop({ required: true, ref: () => User })
	public user!: Ref<User>;

	@prop({ required: true, ref: () => PunchMarketing })
	public marketing!: Ref<PunchMarketing>;

	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ type: Number, default: 1 })
	public completedOrders!: number;

	@prop({ type: Date })
	public expiryDate!: Date;

	@prop({ type: Date, default: null })
	public completedAt?: Date;

	@prop({ type: Date, default: null })
	public couponExpiryDate: Date;

	@prop({ type: Boolean, default: false })
	public discountApplied!: boolean;

	@prop({ required: true, type: PunchMarketing })
	public marketingSnapshot!: PunchMarketing;
}
