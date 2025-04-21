import { prop, Ref } from '@typegoose/typegoose';
import { Attribute } from '../attribute.model';
import { AttributeItem } from './attribute-item.model';

export class LineItemAttribute {
	@prop({ required: true, ref: () => Attribute })
	public attribute!: Ref<Attribute>;

	@prop({ required: true, type: [AttributeItem] })
	public selectedItems!: AttributeItem[];
}
