import { getModelForClass, modelOptions, prop, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { CouponType } from '../../../utilities/enum';

@modelOptions({ schemaOptions: { collection: 'coupons', discriminatorKey: 'couponType' } })
export class Coupon extends TimeStamps {
	@prop({ required: true, uppercase: true, trim: true, type: String })
	public code!: string;

	@prop({ required: true, type: String, enum: CouponType })
	public couponType!: CouponType;

	@prop({ type: Number, default: null })
	public orderLimitPerUser?: number | null;
}

export const CouponModel: ReturnModelType<typeof Coupon> = getModelForClass(Coupon);
