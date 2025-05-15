import { prop } from '@typegoose/typegoose';

export class RiderBatchesSettings {
	@prop({ type: Number, default: 0, min: 0 })
	riderBatch?: number;

	@prop({ type: Number, default: 0, min: 0 })
	delayTime?: number; // in mins
}
