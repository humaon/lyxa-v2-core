import { prop } from '@typegoose/typegoose';
import { ZoneGeometryType } from '../../../../utilities/enum';

export class ZoneGeometry {
	@prop({ type: String, enum: ZoneGeometryType, default: ZoneGeometryType.POLYGON })
	public type?: ZoneGeometryType;

	@prop({ required: true, type: () => [[[Number]]] }) // [longitude, latitude]
	public coordinates!: number[][][];
}
