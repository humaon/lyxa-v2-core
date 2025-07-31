import { prop, Ref } from '@typegoose/typegoose';
import { Attribute } from '../attribute.model';
import { AttributeItem } from './attribute-item.model';

class AttributeSnap {
	@prop({ required: true, type: String })
	public name!: string;
}

export class LineItemAttribute {
	@prop({ required: true, ref: () => Attribute })
	public attribute!: Ref<Attribute>;

	@prop({ type: AttributeSnap })
	public attributeSnap?: AttributeSnap;

	@prop({ required: true, type: [AttributeItem] })
	public selectedItems!: AttributeItem[];
}
