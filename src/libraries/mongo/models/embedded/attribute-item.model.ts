import { prop } from '@typegoose/typegoose';

export class AttributeItem {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ required: true, type: Number })
	public price!: number;

	@prop({ type: Boolean, default: true })
	public isVisible?: boolean;
}
