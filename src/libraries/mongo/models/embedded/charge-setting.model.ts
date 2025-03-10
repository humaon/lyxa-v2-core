import { prop } from '@typegoose/typegoose';
import { ValueType } from '../../../../utilities/enum';

class DeliveryCharge {
	@prop({ required: true, type: Number, min: 0 })
	public from!: number;

	@prop({ required: true, type: Number, min: 0 })
	public to!: number;

	@prop({ required: true, type: Number, min: 0 })
	public charge!: number;

	@prop({ required: true, type: Number, min: 0 })
	public riderCut!: number;
}

export class ChargeSetting {
	@prop({ type: String, enum: ValueType, default: ValueType.PERCENTAGE })
	public valueType?: ValueType;

	@prop({ type: Number, min: 0 })
	public value?: number;

	@prop({ type: () => [DeliveryCharge], default: [] })
	public deliveryCharges?: DeliveryCharge[];

	@prop({ type: () => [DeliveryCharge], default: [] })
	public deliveryChargesForCourier?: DeliveryCharge[];
}
