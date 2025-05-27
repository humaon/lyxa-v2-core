import { prop } from '@typegoose/typegoose';

export class CashSettlement {
	@prop({ type: Number, default: 0 })
	settlementAmount?: number;

	@prop({ type: Number, default: 0 })
	secondarySettlementAmount?: number;

	@prop({ type: Number, default: 0 })
	receivedAmount?: number;

	@prop({ type: Number, default: 0 })
	secondaryReceivedAmount?: number;

	@prop({ type: Number, default: 0 })
	returnedAmount?: number;

	@prop({ type: Number, default: 0 })
	secondaryReturnedAmount?: number;
}
