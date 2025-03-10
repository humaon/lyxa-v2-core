import { getModelForClass, modelOptions, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { DishCategory } from '../../../utilities/enum';
import { Shop } from './shop.model';

@modelOptions({ schemaOptions: { collection: 'dishes' } })
export class Dish extends TimeStamps {
	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: true, type: String })
	public name!: string;

	@prop({ type: String })
	public image?: string;

	@prop({ type: String })
	public description?: string;

	@prop({ required: true, type: String, enum: DishCategory })
	public category!: DishCategory;

	@prop({ type: () => [String], default: [] })
	public ingredients?: string[];

	@prop({ required: true, type: Number })
	public calories!: number;

	@prop({ required: true, type: Number })
	public fat!: number;

	@prop({ required: true, type: Number })
	public fibers!: number;

	@prop({ required: true, type: Number })
	public protein!: number;

	@prop({ required: true, type: () => [Number] })
	public portionPercentage!: number[];

	@prop({ type: Number, default: 0 })
	public sortingOrder?: number;
}

export const DishModel: ReturnModelType<typeof Dish> = getModelForClass(Dish);
