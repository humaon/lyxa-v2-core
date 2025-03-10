import { getModelForClass, modelOptions, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { AttributeItem } from './embedded/attribute-item.model';
import { AttributeItemSelectionType } from '../../../utilities/enum';
import { Shop } from './shop.model';

@modelOptions({ schemaOptions: { collection: 'attributes' } })
export class Attribute extends TimeStamps {
	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: true, type: String })
	public name!: string;

	@prop({ type: Boolean, default: false })
	public isRequired?: boolean;

	@prop({
		required: true,
		type: String,
		enum: AttributeItemSelectionType,
		default: AttributeItemSelectionType.SINGLE,
	})
	public selectionType!: AttributeItemSelectionType;

	@prop({ type: Number, min: 0, default: 0 })
	public minimumRequiredItems?: number;

	@prop({ type: Number, min: 0, default: 0 })
	public maximumRequiredItems?: number;

	@prop({ type: [AttributeItem], default: [] })
	public items?: AttributeItem[];
}

export const AttributeModel: ReturnModelType<typeof Attribute> = getModelForClass(Attribute);
