import { prop, getModelForClass, modelOptions, Ref, ReturnModelType } from '@typegoose/typegoose';
import { BaseReview } from './base/base-review.model';
import { Shop } from './shop.model';

@modelOptions({ schemaOptions: { collection: 'shopReviews' } })
export class ShopReview extends BaseReview {
	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;
}

export const ShopReviewModel: ReturnModelType<typeof ShopReview> = getModelForClass(ShopReview);
