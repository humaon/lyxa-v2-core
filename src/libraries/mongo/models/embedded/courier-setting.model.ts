import { prop } from '@typegoose/typegoose';

export class CourierSetting {
	@prop({ type: Number, default: Infinity })
	maxTotalEstItemsPrice?: number;

	@prop({ type: Number })
	maxDistance?: number;
}
