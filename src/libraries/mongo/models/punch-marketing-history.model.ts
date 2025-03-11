import { getModelForClass, modelOptions, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { User } from './user.model';
import { PunchMarketing } from './providers/punch-marketing.model';

@modelOptions({ schemaOptions: { collection: 'punchMarketingHistories' } })
export class PunchMarketingHistory extends TimeStamps {
	@prop({ required: true, ref: () => User })
	public user!: Ref<User>;

	@prop({ required: true, ref: () => PunchMarketing })
	public marketing!: Ref<PunchMarketing>;

	@prop({ type: Number, default: 1 })
	public completedOrders?: number;

	@prop({ type: Date })
	public expiredAt?: Date;
}

export const PunchMarketingHistoryModel: ReturnModelType<typeof PunchMarketingHistory> =
	getModelForClass(PunchMarketingHistory);
