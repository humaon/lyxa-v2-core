import { index, modelOptions, mongoose, prop, Ref, getModelForClass } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { CoreUser } from './core-user.model';
import { Product } from './product.model';
import { Shop } from './shop.model';
import { UserAddress } from './shared/address.model';
import { Coupon } from './coupon.model';
import { Subscription } from './subscription.model';
import { Status } from '../../../utilities/enum';
import { OTPFields } from './embedded/otp-fields.model';

@index({ location: '2dsphere' })
@modelOptions({ schemaOptions: { collection: 'users' } })
export class User extends TimeStamps {
	@prop({ required: true, type: mongoose.Types.ObjectId, ref: () => CoreUser })
	public coreUser!: Ref<CoreUser>;

	@prop({ type: () => [String], ref: () => Product })
	public favoriteProducts?: Ref<Product>[];

	@prop({ type: () => [String], ref: () => Shop })
	public favoriteShops?: Ref<Shop>[];

	@prop({ type: () => [UserAddress] })
	public addresses?: UserAddress[];

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: String })
	public socialId?: string;

	@prop({ type: Number, default: 0 })
	public tempBalance?: number;

	@prop({ type: Number, default: 0 })
	public orderCompleted?: number;

	@prop({ type: Date })
	public repeatedOrderAt?: Date;

	@prop({ type: Number, default: 0 })
	public walletBalance?: number;

	@prop({ type: Number, default: 0 })
	public tempRewardPoints?: number;

	@prop({ type: () => [String], ref: () => Coupon })
	public coupons?: Ref<Coupon>[];

	@prop({ type: String })
	public newUserCouponDiscountType?: string;

	@prop({ type: Number })
	public newUserCouponValue?: number;

	@prop({ type: Number })
	public newUserCouponMaximumDiscountLimit?: number;

	@prop({ type: Boolean, default: false })
	public isNewUserCouponShowed?: boolean;

	@prop({ type: String, ref: () => Coupon })
	public referralCode?: Ref<Coupon>;

	@prop({ type: String, ref: () => Subscription })
	public subscription?: Ref<Subscription>;

	@prop({ type: Boolean, default: false })
	public isSubscribed?: boolean;

	@prop({ type: String, unique: true, sparse: true })
	public phoneNumber?: string;

	@prop({ type: OTPFields })
	public phoneOtpInfo?: OTPFields;

	@prop({ type: Boolean, default: false })
	public isPhoneVerified?: boolean;

	// Static method to increment/decrement wallet balance
	public static async updateWallet(userId: string, amount: number): Promise<void> {
		const user = await this.findByIdAndUpdate(userId, { $inc: { walletBalance: amount } }, { new: true });

		if (!user) {
			throw new Error('User not found');
		}
	}
}
