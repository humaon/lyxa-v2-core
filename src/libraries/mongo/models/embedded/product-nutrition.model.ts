import { prop } from '@typegoose/typegoose';

export class ProductNutrition {
	@prop({ required: true, type: String, trim: true, maxlength: 20 })
	name: string;

	@prop({ required: true, type: String })
	unit: string;

	@prop({ required: true, type: Number, min: 0, max: 999999999 })
	unitValue: number;
}
