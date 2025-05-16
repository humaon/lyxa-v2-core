import { prop } from '@typegoose/typegoose';
import { Charge } from './delivery-charge-setting.model';
import { ValueType } from '../../../../utilities/enum';


export class ChargeSetting {
	@prop({ type: String, enum: ValueType, default: ValueType.PERCENTAGE })
	public valueType?: ValueType; // percentage or fixed

	@prop({ type: Number })
	public value?: number;

	@prop({ type: [Charge], default: [] })
	public deliveryCharges?: Charge[];

	@prop({ type: [Charge], default: [] })
	public deliveryChargesForCourier?: Charge[];
}