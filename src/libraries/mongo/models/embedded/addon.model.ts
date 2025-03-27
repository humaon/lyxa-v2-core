import { prop, Ref } from '@typegoose/typegoose';
import { Attribute } from '../attribute.model';
import { AttributeItem } from '../embedded/attribute-item.model';

export class AddOn {
	@prop({ required: true, ref: () => Attribute })
	public attribute!: Ref<Attribute>;

	@prop({ required: true })
	public attributeItem!: AttributeItem;

	@prop({ required: true, default: 0 })
	public price!: number;
}
