import { prop } from '@typegoose/typegoose';

export class DeliveryInfo {
	@prop({ type: Number, default: 0 })
	public totalDeliveries!: string;

	@prop({ type: Number, default: 0 })
	public totalDeliveryTime: number; // in seconds
}
