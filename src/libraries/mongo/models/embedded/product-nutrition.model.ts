import { prop } from '@typegoose/typegoose';

export class ProductNutrition {
	@prop({ required: true, type: String })
	name: string;

	@prop({ required: true, type: String })
	unit: string;

	@prop({ required: true, type: Number })
	unitValue: number;
}
