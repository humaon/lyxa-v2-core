import {index, prop} from '@typegoose/typegoose';
import { GeoLocationType } from '../../../../utilities/enum';
import {GeoLocation} from "./geo-location.model";

@index({ location: '2dsphere' })
export class Address {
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

	@prop({ type: String })
	public zone?: string;
}

export class UserAddress extends Address {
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
	public phonenumber: string;
}
