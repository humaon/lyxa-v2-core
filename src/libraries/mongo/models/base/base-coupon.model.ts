import { prop } from '@typegoose/typegoose';
import { CouponExpirationReason, Status, ValueType } from '../../../../utilities/enum';
import { Duration } from '../shared/duration.model';
import { Coupon } from '../coupon.model';

export class BaseCoupon extends Coupon {
	@prop({ required: true, type: String, enum: ValueType })
	public valueType!: ValueType;

	@prop({ required: true, type: Number })
	public value!: number;

	@prop({ type: Number, default: null }) // applicable when valueType percentage
	public maxDiscountLimit?: number | null;

	@prop({ required: true, type: Duration })
	public duration!: Duration;

	@prop({ type: Number, default: null })
	public spendLimit?: number | null;

	@prop({ type: Number, default: null })
	public totalOrderLimit?: number | null;

	@prop({ type: Number, default: null })
	public minOrderValue?: number | null;

	@prop({ type: Boolean, default: false })
	public forNewUserOnly?: boolean;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: String, enum: CouponExpirationReason })
	public expirationReason?: CouponExpirationReason;
}
