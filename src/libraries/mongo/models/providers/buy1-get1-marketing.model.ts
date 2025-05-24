import { prop, Ref } from '@typegoose/typegoose';
import { MarketingType } from '../../../../utilities/enum';
import { Marketing } from '../marketing.model';
import { Product } from '../product.model';
import { ProductMarketing } from '../product-marketing.model';

export class Buy1Get1Marketing extends Marketing {
	public marketingType = MarketingType.BUY1GET1 as const;

	@prop({ type: Boolean, default: false })
	public isEntireMenu?: boolean;

	@prop({
		ref: () => ProductMarketing,
		foreignField: 'marketing',
		localField: '_id',
	})
	public products: Ref<ProductMarketing>;

	@prop({ type: Number, default: 0 })
	public spendLimit?: number;

	@prop({ type: Boolean, default: false })
	public isOnlyForSubscriber?: boolean;
}
