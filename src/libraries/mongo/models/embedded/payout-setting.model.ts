import { prop } from '@typegoose/typegoose';
import { WeekDay } from '../../../../utilities/enum';

export class  PayoutSetting {
	@prop({ required: true, type: Number, enum: WeekDay })
	issuanceDay!: WeekDay;

	@prop({ type: Number, min: 1, default: 1 })
	overDuePeriods?: number;
}
