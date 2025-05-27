import { prop } from '@typegoose/typegoose';

export class OrderPricing {
	@prop({ type: Number, default: 0 })
	subtotal?: number;

	@prop({ type: Number, default: 0 })
	secondarySubtotal?: number;

	@prop({ type: Number, default: 0 })
	deliveryFee?: number;

	@prop({ type: Number, default: 0 })
	secondaryDeliveryFee?: number;

	@prop({ type: Number, default: 0 })
	riderTips?: number;

	@prop({ type: Number, default: 0 })
	secondaryRiderTips?: number;

	@prop({ type: Number, default: 0 })
	total?: number;

	@prop({ type: Number, default: 0 })
	secondaryTotal?: number;

	@prop({ type: Number, default: 0 })
	wallet?: number;

	@prop({ type: Number, default: 0 })
	secondaryWallet?: number;

	@prop({ type: Number, default: 0 })
	paidAmount?: number;

	@prop({ type: Number, default: 0 })
	secondaryPaidAmount?: number;
}

export class RegularOrderPricing extends OrderPricing {
	@prop({ type: Number, default: 0 })
	discount?: number;

	@prop({ type: Number, default: 0 })
	secondaryDiscount?: number;

	@prop({ type: Number, default: 0 })
	loyaltyPointDiscount?: number;

	@prop({ type: Number, default: 0 })
	secondaryLoyaltyPointDiscount?: number;

	@prop({ type: Number, default: 0 })
	couponDiscount?: number;

	@prop({ type: Number, default: 0 })
	secondaryCouponDiscount?: number;

	@prop({ type: Number, default: 0 })
	punchMarketingDiscount?: number;

	@prop({ type: Number, default: 0 })
	secondaryPunchMarketingDiscount?: number;
}
