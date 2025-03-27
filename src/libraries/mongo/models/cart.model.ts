import {
	prop,
	getModelForClass,
	Ref,
	index,
	modelOptions,
	Severity,
	pre,
	ReturnModelType,
} from '@typegoose/typegoose';
import { CoreUser } from './core-user.model';
import { Shop } from './shop.model';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { CartStatus, PaymentPreference, ValueType } from '../../../utilities/enum';
import { UserAddress } from './shared/address.model';
import slugify from 'slugify';
import { randomBytes } from 'crypto';

import { Coupon } from './coupon.model';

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
@index({ slug: 1 }, { unique: true })
@index({ user: 1 })
@index({ shop: 1 })
@index({ status: 1 })
@pre<Cart>('save', async function (next) {
	if (!this.slug) {
		let baseSlug;

		if (this.title) {
			baseSlug = slugify(this.title, {
				lower: true,
				strict: true,
				trim: true,
			});
		} else {
			baseSlug = this.isGroupOrder ? 'group-order' : 'cart';
		}

		const uniqueId = randomBytes(8).toString('hex');
		this.slug = `${baseSlug}-${uniqueId}`;
	}
	next();
})
export class Cart extends TimeStamps {
	@prop({ required: false, trim: true, maxlength: 100 })
	public title?: string;

	@prop({ unique: true, sparse: true })
	public slug!: string;

	@prop({ required: true, ref: () => CoreUser })
	public user!: Ref<CoreUser>;

	@prop({ required: true, ref: () => Shop })
	public shop!: Ref<Shop>;

	@prop({ required: false, type: UserAddress })
	public deliveryAddress?: UserAddress;

	@prop({ default: false })
	public isGroupOrder?: boolean;

	@prop()
	public deadlineToOrder?: Date;

	@prop({ enum: PaymentPreference, type: String })
	public paymentPreference?: string;

	@prop({ default: 1, min: 1 })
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

	@prop({ type: String, enum: ValueType, default: ValueType.PERCENTAGE })
	public discountValueType?: ValueType;

	@prop({ required: true, type: Number })
	public discountValue!: number;
}
