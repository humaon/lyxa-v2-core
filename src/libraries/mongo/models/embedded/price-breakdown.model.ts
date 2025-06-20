import { prop } from '@typegoose/typegoose';

export class PriceBreakdown {
	@prop({ type: String })
	public unit?: string;

	@prop({ type: Number, min: 0, max: 999999999 })
	public unitValue?: number;

	@prop({ required: true, type: Number, min: 0, max: 99999999 })
	public price!: number;
}
