import { getModelForClass, modelOptions, mongoose, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Category } from './category.model';
import { Status } from '../../../utilities/enum';
import { Shop } from './shop.model';

@modelOptions({ schemaOptions: { collection: 'shopCategories' } })
export class ShopCategory extends TimeStamps {
	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: true, ref: () => Category })
	public category!: Ref<Category>;

	@prop({ required: true, type: String, enum: Status, default: Status.ACTIVE })
	public status!: Status;

	@prop({ type: Number, default: 0 })
	public sortingOrder?: number;
}

export const ShopCategoryModel: ReturnModelType<typeof ShopCategory> = getModelForClass(ShopCategory);
