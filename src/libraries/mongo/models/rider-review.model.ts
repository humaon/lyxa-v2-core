import { modelOptions, Severity, prop, Ref } from '@typegoose/typegoose';
import { BaseReview } from './base/base-review.model';
import { Rider } from './rider.model';

@modelOptions({
	schemaOptions: { collection: 'riderReviews' },
	options: {
		allowMixed: Severity.ALLOW,
	},
})
export class RiderReview extends BaseReview {
	@prop({ required: true, Rider: () => Rider })
	public rider!: Ref<Rider>;
}
