import { prop, Ref } from '@typegoose/typegoose';
import { OrderFinance } from '../order-finance.model';
import { ItemType, OrderType } from '../../../../utilities/enum';
import { RegularOrderProfit } from '../embedded/profit.model';
import { Vat } from '../embedded/vat.model';
import { CouponDetails, LoyaltyPoint, MarketingCut } from '../embedded/marketing-cut.model';
import { Parent } from '../parent.model';
import { Shop } from '../shop.model';

export class RegularOrderFinance extends OrderFinance {
	public orderType = OrderType.REGULAR as const;

	@prop({ required: true, ref: () => Parent, index: true })
	public parent!: Ref<Parent>;

	@prop({ required: true, ref: () => Shop, index: true })
	public shop!: Ref<Shop>;

	@prop({ required: true, type: String, enum: ItemType, index: true })
	public itemType!: ItemType;

	@prop({ type: Boolean, default: false })
	public isShopDelivery?: boolean;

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
