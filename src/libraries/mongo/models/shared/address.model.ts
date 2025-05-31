import { Zone } from '../zone.model';
import { GeoLocation } from './geo-location.model';
import { index, prop, Ref } from '@typegoose/typegoose';

@index({ location: '2dsphere' })
export class BaseAddress {
	@prop({ required: true, type: String })
	public address!: string;

	@prop({ type: String })
	public description?: string;

	@prop({ required: true, type: String })
	public city!: string;

	@prop({ required: true, type: String })
	public state!: string;

	@prop({ required: true, type: String })
	public country!: string;

	@prop({ type: GeoLocation })
	public location!: GeoLocation;

	@prop({ required: true, type: Number })
	public latitude!: number;

	@prop({ required: true, type: Number })
	public longitude!: number;
}

export class Address extends BaseAddress {
	@prop({ ref: () => Zone })
	public zone?: Ref<Zone>;
}

export class UserAddress extends BaseAddress {
	@prop({ required: true, type: String })
	public addressLabel!: string;

	@prop({ required: true, type: String })
	public apartment!: string;

	@prop({ required: true, type: String })
	public buildingName!: string;

	@prop({ type: String })
	public deliveryOption?: string;

	@prop({ type: String })
	public instructions?: string;
}

export class CourierAddress extends UserAddress {
	@prop({ type: String })
	public name: string;

	@prop({ required: true, type: String })
	public phoneNumber: string;
}
