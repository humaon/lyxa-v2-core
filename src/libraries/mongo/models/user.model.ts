import { index, modelOptions, mongoose, prop, Ref, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { CoreUser } from './core-user.model';
import { Product } from './product.model';
import { Shop } from './shop.model';
import { UserAddress } from './shared/address.model';
import { Coupon } from './coupon.model';
import { Subscription } from './subscription.model';
import { OnlineStatus, ShopOnlineStatus, Status } from '../../../utilities/enum';
import { OTPFields } from './embedded/otp-fields.model';

@index({ location: '2dsphere' })
@modelOptions({ schemaOptions: { collection: 'users' } })
export class User extends TimeStamps {
	@prop({ required: true, ref: () => CoreUser })
	public coreUser!: Ref<CoreUser>;

	@prop({ type: () => [String], ref: () => Product })
	public favoriteProducts?: Ref<Product>[];

	@prop({ type: () => [String], ref: () => Shop })
	public favoriteShops?: Ref<Shop>[];

	@prop({ type: () => [UserAddress] })
	public addresses?: UserAddress[];

	@prop({ type: String, enum: Status, default: Status.ACTIVE })
	public status?: Status;

	@prop({ type: Number, default: 0 })
	public orderCompleted?: number;

	@prop({ type: Date })
	public repeatedOrderAt?: Date;

	@prop({ type: Number, default: 0 })
	public walletBalance?: number;

	@prop({ ref: () => Coupon })
	public coupons?: Ref<Coupon>[];

	@prop({ type: String })
	public newUserCouponDiscountType?: string;

	@prop({ type: Number })
	public newUserCouponValue?: number;

	@prop({ type: Number })
	public newUserCouponMaximumDiscountLimit?: number;

	@prop({ type: Boolean, default: false })
	public isNewUserCouponShowed?: boolean;

	@prop({ ref: () => Coupon })
	public referralCode?: Ref<Coupon>;

	@prop({ type: String, ref: () => Subscription })
	public subscription?: Ref<Subscription>;

	@prop({ type: Boolean, default: false })
	public isSubscribed?: boolean;

	@prop({ type: String, unique: true, sparse: true })
	public phoneNumber?: string;

	@prop({ type: () => OTPFields })
	public phoneOtpInfo?: OTPFields;

	@prop({ type: Boolean, default: false })
	public isPhoneVerified?: boolean;

	@prop({
		type: String,
		enum: OnlineStatus,
		default: OnlineStatus.OFFLINE,
	})
	public onlineStatus?: OnlineStatus;

	public static async updateWallet(this: ReturnModelType<typeof User>, userId: string, amount: number) {
		return this.findByIdAndUpdate(userId, { $inc: { walletBalance: amount } }, { new: true });
	}
}
