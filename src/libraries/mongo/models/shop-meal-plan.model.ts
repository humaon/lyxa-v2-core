import { getModelForClass, modelOptions, mongoose, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Package } from './embedded/package.model';
import { MealPlan } from './meal-plan.model';
import { Shop } from './shop.model';
import { Dish } from './dish.model';

@modelOptions({ schemaOptions: { collection: 'shopMealPlans' } })
export class ShopMealPlan extends TimeStamps {
	@prop({ required: true, ref: () => MealPlan })
	public mealPlan!: Ref<MealPlan>;

	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ ref: () => Dish, default: [] })
	public dishes?: Ref<Dish>[];

	@prop({ type: () => [Package], default: [] })
	public packages?: Package[];
}

export const ShopMealPlanModel: ReturnModelType<typeof ShopMealPlan> = getModelForClass(ShopMealPlan);
