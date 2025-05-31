import { prop, Ref } from '@typegoose/typegoose';
import { PayoutType } from '../../../../utilities/enum';
import { Payout } from '../payout.model';
import { Parent } from '../parent.model';
import { Shop } from '../shop.model';

export class ShopPayoutBreakdown {
	@prop({ type: Number, default: 0 })
	originalOrderAmount?: number;

	@prop({ type: Number, default: 0 })
	discount: number;

	@prop({ type: Number, default: 0 })
	loyaltyPoint: number;

	@prop({ type: Number, default: 0 })
	buy1get1: number;

	@prop({ type: Number, default: 0 })
	coupon: number;

	@prop({ type: Number, default: 0 })
	companyMarketingCashback: number;

	@prop({ type: Number, default: 0 })
	orderAmount: number;

	@prop({ type: Number, default: 0 })
	companyFees: number;

	@prop({ type: Number, default: 0 })
	freeDeliveryByShop: number;

	@prop({ type: Number, default: 0 })
	featured: number;

	@prop({ type: Number, default: 0 })
	replacementOrderByShop: number;

	@prop({ type: Number, default: 0 })
	replacementOrderByCompany: number;

	@prop({ type: Number, default: 0 })
	endorseLossByShopForItems: number;

	@prop({ type: Number, default: 0 })
	endorseLossByShopForDelivery: number;

	@prop({ type: Number, default: 0 })
	refundedAmountByShop: number;

	@prop({ type: Number, default: 0 })
	removeCreditFromShop: number;

	@prop({ type: Number, default: 0 })
	addCreditToShop: number;

	@prop({ type: Number, default: 0 })
	shopSelfDelivery: number;

	@prop({ type: Number, default: 0 })
	vat: number;

	@prop({ type: Number, default: 0 })
	shopPayouts: number;

	@prop({ type: Number, default: 0 })
	shopSelfCashInHand: number;

	@prop({ type: Number, default: 0 })
	totalPayouts: number;
}

export class ShopPayout extends Payout {
	public payoutType = PayoutType.SHOP as const;

	@prop({ required: true, ref: () => Parent })
	public parent!: Ref<Parent>;

	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: true, type: ShopPayoutBreakdown })
	public payoutBreakdown!: ShopPayoutBreakdown;
}
