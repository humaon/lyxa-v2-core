import { modelOptions, prop, Ref, index } from '@typegoose/typegoose';
import { BaseReview } from './base/base-review.model';
import { Shop } from './shop.model';
import { Parent } from './parent.model';

@modelOptions({ schemaOptions: { collection: 'shopReviews' } })
@index({ shop: 1, createdAt: 1 }, { partialFilterExpression: { deletedAt: null } })
@index({ parent: 1, createdAt: 1 }, { partialFilterExpression: { deletedAt: null } })
export class ShopReview extends BaseReview {
	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: true, ref: () => Parent })
	public parent!: Ref<Parent>;
}
