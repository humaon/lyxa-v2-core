import { prop } from '@typegoose/typegoose';
import { ValueType } from '../../../../utilities/enum';

export class Charge {
	@prop({ type: String, enum: ValueType, default: ValueType.PERCENTAGE })
	public valueType?: ValueType;

	@prop({ required: true, type: Number, min: 0 })
	public value!: number;
}
