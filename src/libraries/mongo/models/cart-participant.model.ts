import { prop, Ref, index, modelOptions, Severity } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Cart } from './cart.model';
import { PaymentMethod } from '../../../utilities/enum';
import { PaymentInformation } from './embedded/payment-infromation.model';
import { User } from './user.model';

/**
 * CartParticipant model - Tracks users participating in a group cart
 */
@modelOptions({
	schemaOptions: {
		collection: 'cartParticipants',
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
	},
	options: {
		allowMixed: Severity.ALLOW,
	},
})
@index({ cart: 1, user: 1 }, { unique: true })
@index({ cart: 1 })
export class CartParticipant extends TimeStamps {
	@prop({ required: true, ref: () => Cart })
	public cart!: Ref<Cart>;

	@prop({ required: true, ref: () => User })
	public user!: Ref<User>;

	@prop({ default: () => new Date() })
	public joinedAt!: Date;

	@prop({ default: false })
	public isReady!: boolean;

	@prop({ default: false })
	public isPaid!: boolean;

	@prop()
	public readyAt?: Date;

	@prop({ default: 0 })
	public spentAmount!: number;

	@prop({ enum: PaymentMethod, type: String })
	public paymentMethod?: PaymentMethod;

	@prop({ type: () => PaymentInformation })
	public paymentInformation?: PaymentInformation;
}
