import { prop, Ref } from "@typegoose/typegoose";
import { Coupon } from "./coupon.model";

export class OrderPricing {
	@prop({ required: true, default: 0 })
	subtotal: number;

	@prop({ default: 0 })
	secondarySubtotal: number;

	@prop({ default: 0 })
	deliveryFee: number;

	@prop({ default: 0 })
	secondaryDeliveryFee: number;

	@prop({ default: 0 })
	vat: number;

	@prop({ default: 0 })
	secondaryVat: number;

	@prop({ ref: () => Coupon })
	appliedCoupon?: Ref<Coupon>;

	// Optional snapshot of the line items at time of order
	// This is useful if we need to reference order contents directly
	// without requiring a cart lookup, and protects against cart modifications
	@prop({ type: () => Object, default: {} })
	appliedCouponSnapshot?: Record<string, any>;

	@prop({ default: 0 })
	discountValue: number;

	@prop({ default: 0 })
	secondaryDiscountValue: number;

	@prop({ default: 0 })
	serviceCharge: number;

	@prop({ default: 0 })
	secondaryServiceCharge: number;

	@prop({ required: true, default: 0 })
	total: number;

	@prop({ default: 0 })
	secondaryTotal: number;
}