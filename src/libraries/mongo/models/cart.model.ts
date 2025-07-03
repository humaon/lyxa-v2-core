import { prop, Ref, index, modelOptions, Severity, pre } from '@typegoose/typegoose';
import { Shop } from './shop.model';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { CartStatus, PaymentPreference } from '../../../utilities/enum';
import { UserAddress } from './shared/address.model';
import slugify from 'slugify';
import { randomBytes } from 'crypto';

import { Coupon } from './coupon.model';
import { User } from './user.model';
import { LineItem } from './line-item.model';

/**
 * Cart configuration model using Typegoose with automatic slug generation
 */
@modelOptions({
	schemaOptions: {
		collection: 'carts',
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
	},
	options: {
		allowMixed: Severity.ALLOW,
	},
})
@index({ slug: 1 }, { unique: true, sparse: true })
@index({ user: 1 })
@index({ shop: 1 })
@index({ status: 1 })
@index(
	{ user: 1, shop: 1 },
	{
		unique: true,
		partialFilterExpression: {
			status: { $in: [CartStatus.ACTIVE, CartStatus.LOCKED] },
			deletedAt: null,
		},
	}
)
@pre<Cart>('save', async function (next) {
	if (this.title && !this.slug) {
		const baseSlug = slugify(this.title, {
			lower: true,
			strict: true,
			trim: true,
		});

		const uniqueId = randomBytes(8).toString('hex');
		this.slug = `${baseSlug}-${uniqueId}`;
	}
	next();
})
export class Cart extends TimeStamps {
	@prop({ trim: true, maxlength: 100 })
	public title?: string;

	@prop()
	public slug?: string;

	@prop({ required: true, ref: () => User })
	public user!: Ref<User>;

	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: false, type: UserAddress })
	public deliveryAddress?: UserAddress;

	@prop({ type: Boolean, default: false })
	public isGroupOrder?: boolean;

	@prop({ type: Date })
	public deadlineToOrder?: Date;

	@prop({ type: String, enum: PaymentPreference })
	public paymentPreference?: PaymentPreference;

	@prop({ type: Number, default: Infinity })
	public spendingLimitForGuest?: number;

	@prop({
		enum: CartStatus,
		type: String,
		default: CartStatus.ACTIVE,
		required: true,
	})
	public status!: CartStatus;

	@prop({ ref: () => Coupon })
	public coupon?: Ref<Coupon>;

	@prop({
		ref: () => LineItem,
		foreignField: 'cart',
		localField: '_id',
	})
	public lineItems: Ref<LineItem>[];
}
