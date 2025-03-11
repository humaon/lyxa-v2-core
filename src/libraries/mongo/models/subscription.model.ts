import { getModelForClass, modelOptions, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import {
	PaidCurrency,
	PaymentMethod,
	PaymentStatus,
	SubscriptionPackage,
	SubscriptionStatus,
} from '../../../utilities/enum';
import { Duration } from './shared/duration.model';
import { SubscriptionSummary } from './embedded/subscription-summary.model';
import { CoreUser } from './core-user.model';
import { Transaction } from './transaction.model';

@modelOptions({ schemaOptions: { collection: 'subscriptions' } })
export class Subscription extends TimeStamps {
	@prop({ required: true, ref: () => CoreUser })
	public user!: Ref<CoreUser>;

	@prop({ type: String, enum: SubscriptionPackage, default: SubscriptionPackage.MONTHLY })
	public package?: SubscriptionPackage;

	@prop({ required: true, type: Number })
	public fee!: number;

	@prop({ required: true, type: Number })
	public secondaryFee!: number;

	@prop({ type: SubscriptionSummary })
	public summary?: SubscriptionSummary;

	@prop({ required: true, type: Duration })
	public duration!: Duration;

	@prop({ type: String, enum: SubscriptionStatus, default: SubscriptionStatus.ONGOING })
	public status?: SubscriptionStatus;

	@prop({ type: Boolean, default: true })
	public autoRenew?: boolean;

	@prop({ type: String })
	public cancelReason?: string;

	@prop({ required: true, type: String, enum: PaymentMethod })
	public paymentMethod!: PaymentMethod;

	@prop({ type: String, enum: PaymentStatus, default: PaymentStatus.PENDING })
	public paymentStatus?: PaymentStatus;

	@prop({ ref: () => Transaction, default: [] })
	public transactions?: Ref<Transaction>[];

	@prop({ type: String, enum: PaidCurrency, default: PaidCurrency.BASE })
	public paidCurrency?: PaidCurrency;
}

export const SubscriptionModel: ReturnModelType<typeof Subscription> = getModelForClass(Subscription);
