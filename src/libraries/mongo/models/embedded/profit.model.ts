import { prop } from '@typegoose/typegoose';

export class CourierOrderProfit {
	@prop({ type: Number, default: 0 })
	public profitFromDelivery?: number;

	@prop({ type: Number, default: 0 })
	public secondaryProfitFromDelivery?: number;

	@prop({ type: Number, default: 0 })
	public totalProfit?: number;

	@prop({ type: Number, default: 0 })
	public secondaryTotalProfit?: number;
}

export class RegularOrderProfit extends CourierOrderProfit {
	@prop({ type: Number, default: 0 })
	public profitFromItem?: number;

	@prop({ type: Number, default: 0 })
	public secondaryProfitFromItem?: number;
}

export class RiderProfit extends CourierOrderProfit {
	@prop({ type: Number, default: 0 })
	public profitFromTips?: number;

	@prop({ type: Number, default: 0 })
	public secondaryProfitFromTips?: number;
}
