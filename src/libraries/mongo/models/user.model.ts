import {index, modelOptions, mongoose, prop, Ref} from "@typegoose/typegoose";
import {TimeStamps} from "@typegoose/typegoose/lib/defaultClasses";
import {CoreUser} from "./core-user.model";
import {Product} from "./product.model";
import {Shop} from "./shop.model";
import {Address} from "./shared/address.model";
import {Coupon} from "./coupon.model";
import {Subscription} from "./subscription.model";
import {GeoLocation} from "./shared/geo-location.model";

export enum UserStatus {
    PENDING = "PENDING",
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE"
}

@index({ location: '2dsphere' })
@modelOptions({
    schemaOptions: {
        timestamps: true,
        collection: 'users'
    }
})
export class User extends TimeStamps {
    @prop({ required: true, type: mongoose.Types.ObjectId, ref: () => CoreUser })
    public coreUser!: Ref<CoreUser>;

    @prop({ type: String })
    public company_name?: string;

    @prop({ type: () => [String], ref: () => Product })
    public favoritesProducts?: Ref<Product>[];

    @prop({ type: () => [String], ref: () => Shop })
    public favoritesShops?: Ref<Shop>[];

    @prop({ type: () => [String], ref: () => Address })
    public address?: Ref<Address>[];

    @prop({ type: GeoLocation })
    public location?: GeoLocation;

    @prop({
        type: String,
        enum: UserStatus,
        default: UserStatus.ACTIVE
    })
    public status?: UserStatus;

    @prop({ type: String })
    public social_id?: string;

    @prop({ type: Date, default: null })
    public deletedAt?: Date | null;

    @prop({ type: Number, default: 0 })
    public tempBalance?: number;

    @prop({ type: Number, default: 0 })
    public orderCompleted?: number;

    @prop({ type: Date })
    public repeatedOrderAt?: Date;

    @prop({
        type: Number,
        default: 0,
        set: (points: number) => Math.max(points, 0),
        get: (points: number) => Math.max(points, 0)
    })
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
}
