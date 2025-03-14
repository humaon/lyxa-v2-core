import { modelOptions, prop, Ref } from "@typegoose/typegoose";
import { TimeStamps } from "@typegoose/typegoose/lib/defaultClasses";
import { Dish } from "./dish.model";
import { Package } from "./embedded/package.model";
import { MealPlan } from "./meal-plan.model";
import { Shop } from "./shop.model";

@modelOptions({ schemaOptions: { collection: "shopMealPlans" } })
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
