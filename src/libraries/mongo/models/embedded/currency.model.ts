import { prop } from '@typegoose/typegoose';

export class Currency {
	@prop({ type: String })
	public symbol?: string;

	@prop({ required: true, type: String })
	public name!: string;

	@prop({ type: String })
	public code?: string;

	@prop({ type: Number, default: 0.01 })
	public roundTo?: number;
}
