import { prop } from '@typegoose/typegoose';
import { ValueType, OrderType } from '../../../../utilities/enum';

class Charge {
	@prop({ required: true, type: Number, min: 0 })
	public from!: number;

	@prop({ required: true, type: Number, min: 0 })
	public to!: number;

	@prop({ required: true, type: Number, min: 0 })
	public charge!: number;

	@prop({ required: true, type: Number, min: 0 })
	public riderCut!: number;
}

class DeliveryCharge {
	@prop({ type: String, enum: OrderType, default: OrderType.REGULAR })
	type: string;

	@prop({ type: () => [Charge], default: [] })
	charges: Charge[]
}

export class ChargeSetting {
	@prop({ type: String, enum: ValueType, default: ValueType.PERCENTAGE })
	public valueType?: ValueType;

	@prop({ type: Number, min: 0 })
	public value?: number;

	@prop({ type: () => DeliveryCharge })
	public deliveryCharges?: DeliveryCharge;
}
