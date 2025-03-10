import { prop } from '@typegoose/typegoose';

export class ZoneGeometry {
	@prop({ required: true, type: String, enum: ['Polygon'] })
	public type!: string;

	@prop({ required: true, type: () => [[[Number]]] }) // [longitude, latitude]
	public coordinates!: number[][][];
}
