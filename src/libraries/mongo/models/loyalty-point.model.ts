import { modelOptions, prop, Ref, mongoose } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';

import { CoreUser } from './core-user.model';

class UsedPoint {
	@prop({ required: true })
	public amountUsed!: number;

	@prop({ required: true })
	public dateUsed!: Date;
}

@modelOptions({ schemaOptions: { collection: 'loyaltyPoints' } })
export class LoyaltyPoint extends TimeStamps {
	@prop({ required: true })
	public points!: number;

	@prop({ required: true })
	public dateGenerated!: Date;

	@prop({ required: true })
	public dateExpiry!: Date;

	@prop({ required: true, ref: () => CoreUser })
	public coreUser!: Ref<CoreUser>;

	@prop({ required: true, type: mongoose.Schema.Types.ObjectId })
	public shopId!: mongoose.Types.ObjectId;

	@prop({ required: true })
	public shopName!: string;

	@prop({ required: true })
	public shopLogo!: string;

	@prop({ required: true })
	public tenant!: string;

	@prop({ required: true, type: mongoose.Schema.Types.ObjectId })
	public orderId!: mongoose.Types.ObjectId;

	@prop({ type: () => [UsedPoint], default: [] })
	public usedPoints!: UsedPoint[];
}
