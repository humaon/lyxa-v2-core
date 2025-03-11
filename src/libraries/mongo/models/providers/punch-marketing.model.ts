import { getDiscriminatorModelForClass, prop, ReturnModelType } from '@typegoose/typegoose';
import { MarketingType, ValueType } from '../../../../utilities/enum';
import { Marketing, MarketingModel } from '../marketing.model';

export class PunchMarketing extends Marketing {
	public marketingType = MarketingType.PUNCH_MARKETING as const;

	@prop({ required: true, type: Number, min: 1, max: 7 })
	public targetOrders!: number;

	@prop({ required: true, type: Number })
	public minimumOrderValue!: number;

	@prop({ required: true, type: Number, min: 1 })
	public dayLimit!: number;

	@prop({ required: true, type: String, enum: ValueType })
	public couponValueType!: ValueType;

	@prop({ required: true, type: Number })
	public couponValue!: number;

	@prop({ required: true, type: Number, min: 1 })
	public couponDurationInDays?: number;
}

export const PunchMarketingModel: ReturnModelType<typeof PunchMarketing> = getDiscriminatorModelForClass(
	MarketingModel,
	PunchMarketing,
	MarketingType.PUNCH_MARKETING
);
