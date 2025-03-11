import { prop } from '@typegoose/typegoose';

export class RiderSetting {
	@prop({ type: Number, default: 8, min: 0 })
	dailyWorkingHours?: number;

	@prop({ type: Number, default: Infinity, min: 0 })
	bobCashSettlementLimit?: number;

	@prop({ type: () => [Number], default: [] })
	tips?: number[];

	@prop({ type: () => [String], default: [] })
	equipments?: string[];
}
