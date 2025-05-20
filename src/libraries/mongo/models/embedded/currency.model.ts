import { prop } from '@typegoose/typegoose';

export class Currency {
	@prop({ type: String })
	public symbol?: string;

	@prop({ required: true, type: String })
	public name!: string;

	@prop({ type: String })
	public symbolNative?: string;

	@prop({ type: Number })
	public decimalDigits?: number;

	@prop({ type: Number })
	public rounding?: number;

	@prop({ type: String })
	public code?: string;

	@prop({ type: String })
	public namePlural?: string;

	@prop({ type: String })
	public flag?: string;
}
