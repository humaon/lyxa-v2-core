import { mongoose, prop, Ref } from '@typegoose/typegoose';
import { Dish } from '../dish.model';

class DishWithPortion {
	@prop({ required: true, ref: () => Dish })
	public dish!: Ref<Dish>;

	@prop({ required: true, type: () => [Number] })
	public portionPercentageForPackages?: number[];
}

class MealCategory {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ required: true, type: () => [DishWithPortion] })
	public dishes!: DishWithPortion[];
}

class CalorieRange {
	@prop({ required: true, type: Number })
	public from!: number;

	@prop({ required: true, type: Number })
	public to!: number;
}

class PackageRange {
	@prop({ required: true, type: String })
	public title!: string;

	@prop({ required: true, type: CalorieRange })
	public calorieRange!: CalorieRange;

	@prop({ required: true, type: Number })
	public price!: number;

	@prop({ required: true, type: () => [MealCategory], default: [] })
	public categories!: MealCategory[];
}

export class Package {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ required: true, type: () => [PackageRange] })
	public ranges?: PackageRange[];
}
