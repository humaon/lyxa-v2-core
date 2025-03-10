import { prop } from '@typegoose/typegoose';

export class SubscriptionSummary {
	@prop({ type: Number, default: 0 })
	public wallet?: number;

	@prop({ type: Number, default: 0 })
	public secondaryWallet?: number;

	@prop({ type: Number, default: 0 })
	public card?: number;

	@prop({ type: Number, default: 0 })
	public secondaryCard?: number;

	@prop({ type: Number, default: 0 })
	public cash?: number;

	@prop({ type: Number, default: 0 })
	public secondaryCash?: number;
}
