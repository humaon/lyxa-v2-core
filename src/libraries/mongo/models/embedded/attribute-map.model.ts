import { Types } from 'mongoose';
import { prop, Ref } from '@typegoose/typegoose';
import { Attribute } from '../attribute.model';

export class AttributeMap {
	@prop({ required: true, ref: () => Attribute })
	public attribute!: Ref<Attribute>;

	@prop({ type: () => [Types.ObjectId], default: [] })
	public hiddenItems?: Types.ObjectId[];
}
