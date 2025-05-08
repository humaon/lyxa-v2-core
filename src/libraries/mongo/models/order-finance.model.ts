import { modelOptions, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { OrderPricing } from './embedded/order-pricing.model';
import { Order } from './order.model';
import { number } from 'zod';
import { Coupon } from './coupon.model';

class BaseProfit {
	@prop({ type: number, default: 0 })
	public profitFromDelivery?: number;

	@prop({ type: number, default: 0 })
	public secondaryProfitFromDelivery?: number;

	@prop({ type: number, default: 0 })
	public totalProfit?: number;

	@prop({ type: number, default: 0 })
	public secondaryTotalProfit?: number;
}

class Profit extends BaseProfit {
	@prop({ type: number, default: 0 })
	public profitFromItem?: number;

	@prop({ type: number, default: 0 })
	public secondaryProfitFromItem?: number;
}

class RiderProfit extends BaseProfit {
	@prop({ type: number, default: 0 })
	public profitFromTips?: number;

	@prop({ type: number, default: 0 })
	public secondaryProfitFromTips?: number;
}

class Vat {
	@prop({ type: number, default: 0 })
	public companyVat?: number;

	@prop({ type: number, default: 0 })
	public secondaryCompanyVat?: number;
}

class DiscountCut {
	@prop({ type: number, default: 0 })
	public companyCut?: number;

	@prop({ type: number, default: 0 })
	public secondaryCompanyCut?: number;

	@prop({ type: number, default: 0 })
	public shopCut?: number;

	@prop({ type: number, default: 0 })
	public secondaryShopCut?: number;
}

class LoyaltyPoint extends DiscountCut {
	@prop({ type: number, default: 0 })
	public redeemCashback?: number;

	@prop({ type: number, default: 0 })
	public secondaryRedeemCashback?: number;

	@prop({ type: number, default: 0 })
	public points?: number;
}

class CouponDetails extends DiscountCut {
	@prop({ ref: () => Coupon, default: 0 })
	public coupon?: Ref<Coupon>;

	@prop({ type: Object, default: {} })
	public snap?: object;
}

@modelOptions({ schemaOptions: { collection: 'orderFinances' } })
export class OrderFinance extends TimeStamps {
	@prop({ required: true, ref: () => Order, index: true, unique: true })
	public order!: Ref<Order>;

	@prop({ type: () => OrderPricing })
	public pricing?: OrderPricing;

	@prop({ type: () => Profit })
	public companyProfit?: Profit;

	@prop({ type: () => Profit })
	public shopProfit?: Profit;

	@prop({ type: () => RiderProfit })
	public riderProfit?: RiderProfit;

	@prop({ type: () => Vat })
	public vat?: Vat;

	@prop({ type: () => DiscountCut })
	public discount?: DiscountCut;

	@prop({ type: () => DiscountCut })
	public buy1get1?: DiscountCut;

	@prop({ type: () => LoyaltyPoint })
	public loyaltyPoint?: LoyaltyPoint;

	@prop({ type: () => CouponDetails })
	public coupon?: CouponDetails;

	@prop({ type: () => DiscountCut })
	public freeDelivery?: DiscountCut;

	@prop({ type: () => DiscountCut })
	public replacementOrder?: DiscountCut;

	@prop({ type: () => DiscountCut })
	public endureLoss?: DiscountCut;
}
