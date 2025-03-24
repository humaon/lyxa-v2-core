import { prop } from '@typegoose/typegoose';

export class RiderEquipment {
	@prop({ type: String })
	public name?: string;

	@prop({ type: Number })
	public quantity?: number;
}
