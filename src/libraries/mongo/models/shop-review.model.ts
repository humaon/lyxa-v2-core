import { modelOptions, prop, Ref, Index } from '@typegoose/typegoose';
import { BaseReview } from './base/base-review.model';
import { Shop } from './shop.model';
import { Parent } from './parent.model';

@Index({ shop: 1 })
@modelOptions({ schemaOptions: { collection: 'shopReviews' } })
export class ShopReview extends BaseReview {
	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: true, ref: () => Parent })
	public parent!: Ref<Parent>;
}
