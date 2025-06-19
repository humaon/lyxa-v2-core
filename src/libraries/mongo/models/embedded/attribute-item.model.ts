import { prop } from '@typegoose/typegoose';

export class AttributeItem {
	@prop({ required: true, type: String, trim: true, maxlength: 20 })
	public name!: string;

	@prop({ required: true, type: Number, min: 0 })
	public price!: number;

	@prop({ type: Boolean, default: true })
	public isVisible?: boolean;
}
