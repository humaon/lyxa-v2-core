import { modelOptions, prop, Ref, getModelForClass, ReturnModelType, Index } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { ItemType, Status } from '../../../utilities/enum';

@modelOptions({ schemaOptions: { collection: 'categories' } })
@Index({ name: 1, isGlobal: 1 }, { unique: true, partialFilterExpression: { isGlobal: true } })
export class Category extends TimeStamps {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ required: true, type: String })
	public image!: string;

	@prop({ required: true, type: String, enum: ItemType })
	public itemType!: ItemType;

	@prop({ ref: () => Category })
	public parentCategory?: Ref<Category>;

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: Boolean, default: false })
	public isGlobal?: boolean;

	@prop({ type: String })
	public note?: string;
}

export const CategoryModel: ReturnModelType<typeof Category> = getModelForClass(Category);
