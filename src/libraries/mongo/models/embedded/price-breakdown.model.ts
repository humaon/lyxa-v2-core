import { prop } from '@typegoose/typegoose';

export class PriceBreakdown {
	@prop({ type: String })
	public unit?: string;

	@prop({ type: Number, min: 0 })
	public unitValue?: number;

	@prop({ required: true, type: Number, min: 0 })
	public price!: number;
}
