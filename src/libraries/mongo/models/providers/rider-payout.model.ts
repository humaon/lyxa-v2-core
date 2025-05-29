import { prop, Ref } from '@typegoose/typegoose';
import { PayoutType } from '../../../../utilities/enum';
import { Payout } from '../payout.model';
import { Rider } from '../rider.model';

export class RiderPayoutBreakdown {
	@prop({ type: Number, default: 0 })
	deliveryFee?: number;

	@prop({ type: Number, default: 0 })
	companyDeliveryCut: number;

	@prop({ type: Number, default: 0 })
	riderTips: number;

	@prop({ type: Number, default: 0 })
	riderAddCredit: number;

	@prop({ type: Number, default: 0 })
	riderRemoveCredit: number;

	@prop({ type: Number, default: 0 })
	riderWeeklyReward: number;

	@prop({ type: Number, default: 0 })
	totalPayouts: number;
}

export class RiderPayout extends Payout {
	public payoutType = PayoutType.RIDER as const;

	@prop({ required: true, ref: () => Rider })
	public rider!: Ref<Rider>;

	@prop({ required: true, type: RiderPayoutBreakdown })
	public payoutBreakdown!: RiderPayoutBreakdown;
}
