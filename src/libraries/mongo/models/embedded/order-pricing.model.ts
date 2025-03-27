import { prop } from "@typegoose/typegoose";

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