import { prop } from '@typegoose/typegoose';

export class Currency {
	@prop({ required: true, type: String })
	public symbol!: string;

	@prop({ required: true, type: String })
	public name!: string;

	@prop({ required: true, type: String })
	public symbolNative!: string;

	@prop({ required: true, type: Number })
	public decimalDigits!: number;

	@prop({ required: true, type: Number })
	public rounding!: number;

	@prop({ required: true, type: String })
	public code!: string;

	@prop({ required: true, type: String })
	public namePlural!: string;

	@prop({ required: true, type: String })
	public flag!: string;
}
