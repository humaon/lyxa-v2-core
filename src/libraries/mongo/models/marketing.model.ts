import {
	getDiscriminatorModelForClass,
	getModelForClass,
	modelOptions,
	prop,
	Ref,
	ReturnModelType,
} from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Shop } from './shop.model';
import { MarketingStatus, MarketingType, ValueType } from '../../../utilities/enum';
import { Duration } from './shared/duration.model';
import { ProductMarketing } from './product-marketing.model';
import { Product } from './product.model';
import { LoyaltyPointCategory } from './loyalty-point-category.model';

@modelOptions({ schemaOptions: { collection: 'marketings', discriminatorKey: 'marketingType' } })
export class Marketing extends TimeStamps {
	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: true, type: String, enum: MarketingType })
	public marketingType!: MarketingType;

	@prop({ required: true, type: Boolean })
	public isAppliedByAdmin!: boolean;

	@prop({ required: true, type: Duration })
	public duration!: Duration;

	@prop({ type: String, enum: MarketingStatus, default: MarketingStatus.ACTIVE })
	public status?: MarketingStatus;

	@prop({ type: Date, default: null })
	public pausedAt?: Date | null;
}

export class DiscountMarketing extends Marketing {
	public marketingType = MarketingType.DISCOUNT as const;

	@prop({ type: Boolean, default: false })
	public isEntireMenu?: boolean;

	@prop({ type: String, enum: ValueType })
	public valueType?: ValueType;

	@prop({ type: Number })
	public value?: number;

	@prop({ ref: () => ProductMarketing, default: [] })
	public products?: Ref<ProductMarketing>[];

	@prop({ type: Number, default: 0 })
	public maxDiscountPerOrder?: number;

	@prop({ type: Number, default: 0 })
	public spendLimit?: number;

	@prop({ type: Boolean, default: false })
	public isOnlyForSubscriber?: boolean;
}

export class Buy1Get1Marketing extends Marketing {
	public marketingType = MarketingType.BUY1GET1 as const;

	@prop({ type: Boolean, default: false })
	public isEntireMenu?: boolean;

	@prop({ ref: () => Product, default: [] })
	public products?: Ref<Product>[];

	@prop({ type: Number, default: 0 })
	public spendLimit?: number;

	@prop({ type: Boolean, default: false })
	public isOnlyForSubscriber?: boolean;
}

export class FreeDeliveryMarketing extends Marketing {
	public marketingType = MarketingType.FREE_DELIVERY as const;

	@prop({ type: Number, default: 0 })
	public spendLimit?: number;
}

export class FeaturedMarketing extends Marketing {
	public marketingType = MarketingType.FEATURED as const;

	@prop({ type: Number })
	public amount?: number;
}

export class LoyaltyPointMarketing extends Marketing {
	public marketingType = MarketingType.LOYALTY_POINT as const;

	@prop({ type: Boolean, default: false })
	public isEntireMenu?: boolean;

	@prop({ type: String, enum: ValueType })
	public valueType?: ValueType;

	@prop({ type: Number })
	public value?: number;

	@prop({ ref: () => LoyaltyPointCategory })
	public category?: Ref<LoyaltyPointCategory>;

	@prop({ ref: () => ProductMarketing, default: [] })
	public products?: ProductMarketing[];

	@prop({ type: Number, default: 0 })
	public spendLimit?: number;
}

export class PunchMarketing extends Marketing {
	public marketingType = MarketingType.PUNCH_MARKETING as const;

	@prop({ required: true, type: Number, min: 1, max: 7 })
	public targetOrders!: number;

	@prop({ required: true, type: Number })
	public minimumOrderValue!: number;

	@prop({ required: true, type: Number, min: 1 })
	public dayLimit!: number;

	@prop({ required: true, type: String, enum: ValueType })
	public couponValueType!: ValueType;

	@prop({ required: true, type: Number })
	public couponValue!: number;

	@prop({ required: true, type: Number, min: 1 })
	public couponDurationInDays?: number;
}

export const MarketingModel: ReturnModelType<typeof Marketing> = getModelForClass(Marketing);

export const DiscountMarketingModel: ReturnModelType<typeof DiscountMarketing> =
	getDiscriminatorModelForClass(MarketingModel, DiscountMarketing, MarketingType.DISCOUNT);
export const Buy1Get1MarketingModel: ReturnModelType<typeof Buy1Get1Marketing> =
	getDiscriminatorModelForClass(MarketingModel, Buy1Get1Marketing, MarketingType.BUY1GET1);
export const FreeDeliveryMarketingModel: ReturnModelType<typeof FreeDeliveryMarketing> =
	getDiscriminatorModelForClass(MarketingModel, FreeDeliveryMarketing, MarketingType.FREE_DELIVERY);
export const FeaturedMarketingModel: ReturnModelType<typeof FeaturedMarketing> =
	getDiscriminatorModelForClass(MarketingModel, FeaturedMarketing, MarketingType.FEATURED);
export const LoyaltyPointMarketingModel: ReturnModelType<typeof LoyaltyPointMarketing> =
	getDiscriminatorModelForClass(MarketingModel, LoyaltyPointMarketing, MarketingType.LOYALTY_POINT);
export const PunchMarketingModel: ReturnModelType<typeof PunchMarketing> = getDiscriminatorModelForClass(
	MarketingModel,
	PunchMarketing,
	MarketingType.PUNCH_MARKETING
);
