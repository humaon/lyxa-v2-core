import { prop } from '@typegoose/typegoose';
import { GeoLocationType } from '../../../../utilities/enum';

export class GeoLocation {
	@prop({ type: String, enum: GeoLocationType, default: GeoLocationType.POINT })
	public type?: GeoLocationType;

	@prop({ required: true, type: [Number], default: [0, 0] }) // [longitude, latitude]
	public coordinates!: number[];
}
