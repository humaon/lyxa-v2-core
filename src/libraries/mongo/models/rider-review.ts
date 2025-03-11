import { prop, getModelForClass, modelOptions, ReturnModelType, Ref } from '@typegoose/typegoose';
import { BaseReview } from './base/base-review.model';
import { Rider } from './rider.model';

@modelOptions({ schemaOptions: { collection: 'riderReviews' } })
export class RiderReview extends BaseReview {
	@prop({ required: true, Rider: () => Rider })
	public rider!: Ref<Rider>;
}

export const RiderReviewModel: ReturnModelType<typeof RiderReview> = getModelForClass(RiderReview);
