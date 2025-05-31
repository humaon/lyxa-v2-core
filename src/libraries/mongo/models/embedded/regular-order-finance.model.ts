import { prop } from '@typegoose/typegoose';
import { OrderFinance } from './order-finance.model';
import { RegularOrderProfit } from '../embedded/profit.model';
import { Vat } from '../embedded/vat.model';
import { CouponDetails, LoyaltyPoint, MarketingCut } from '../embedded/marketing-cut.model';
import { RegularOrderPricing } from './order-pricing.model';

export class RegularOrderFinance extends OrderFinance {
	@prop({ required: true, type: () => RegularOrderPricing })
	public pricing: RegularOrderPricing;
	
	@prop({ type: () => RegularOrderProfit })
	public companyProfit?: RegularOrderProfit;

	@prop({ type: () => RegularOrderProfit })
	public shopProfit?: RegularOrderProfit;

	@prop({ type: () => Vat })
	public vat?: Vat;

	@prop({ type: () => MarketingCut })
	public discount?: MarketingCut;

	@prop({ type: () => MarketingCut })
	public buy1get1?: MarketingCut;

	@prop({ type: () => LoyaltyPoint })
	public loyaltyPoint?: LoyaltyPoint;

	@prop({ type: () => CouponDetails })
	public coupon?: CouponDetails;

	@prop({ type: () => MarketingCut })
	public freeDelivery?: MarketingCut;

	@prop({ type: () => MarketingCut })
	public replacementOrder?: MarketingCut;

	@prop({ type: () => MarketingCut })
	public endorseLoss?: MarketingCut;
}
