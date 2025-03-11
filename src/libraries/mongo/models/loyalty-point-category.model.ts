import { getModelForClass, modelOptions, prop, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Status } from '../../../utilities/enum';

@modelOptions({ schemaOptions: { collection: 'loyaltyPointCategories' } })
export class LoyaltyPointCategory extends TimeStamps {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: Number, default: 0 })
	public sortingOrder?: number;
}

export const LoyaltyPointCategoryModel: ReturnModelType<typeof LoyaltyPointCategory> =
	getModelForClass(LoyaltyPointCategory);
