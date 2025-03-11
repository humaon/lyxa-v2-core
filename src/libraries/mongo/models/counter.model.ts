import { getModelForClass, modelOptions, prop, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { CounterType } from '../../../utilities/enum';

@modelOptions({ schemaOptions: { collection: 'counters' } })
export class Counter extends TimeStamps {
	@prop({ required: true, unique: true, type: String, enum: CounterType })
	public counterType!: CounterType;

	@prop({ required: true, default: 0 })
	public value!: number;
}

export const CounterModel: ReturnModelType<typeof Counter> = getModelForClass(Counter);
