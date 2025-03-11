import { prop } from '@typegoose/typegoose';
import { ValueType } from '../../../../utilities/enum';

export class ReferralDiscountConfig {
	@prop({
		required: true,
		type: String,
		enum: ValueType,
		default: ValueType.PERCENTAGE,
	})
	public valueType!: ValueType;

	@prop({ required: true, type: Number })
	public value!: number;

	@prop({ type: Number, default: 0 })
	public minimumOrderValue?: number;
}
