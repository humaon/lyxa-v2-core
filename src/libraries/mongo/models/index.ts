import { ServiceLineItem } from './service-line-item.model';
import { RiderPayout } from './providers/rider-payout.model';
import { ShopPayout } from './providers/shop-payout.model';
import { getDiscriminatorModelForClass, getModelForClass, ReturnModelType } from '@typegoose/typegoose';
import { Admin } from './admin.model';
import { AdminAccessControl } from './admin-access-control.model';
import { ActivityLog } from './activity-log.model';
import { UserAppSectionSetting } from './user-app-section-setting.model';
import { Attribute } from './attribute.model';
import { Banner } from './banner.model';
import { BOBFinance } from './bob-finance.model';
import { Brand } from './brand.model';
import { Category } from './category.model';
import { Counter } from './counter.model';
import { Coupon } from './coupon.model';
import { DealSetting } from './deal-setting.model';
import { Dish } from './dish.model';
import { Faq } from './faq.model';
import { Favourite } from './favourite.model';
import { FeaturedSetting } from './featured-setting.model';
import { FilterContainer } from './filter-container.model';
import { ListContainer } from './list-container.model';
import { LoyaltyPointCategory } from './loyalty-point-category.model';
import { LoyaltyPointSetting } from './loyalty-point-setting.model';
import { Marketing } from './marketing.model';
import { MealPlan } from './meal-plan.model';
import { Nutrition } from './nutrition.model';
import { Parent } from './parent.model';
import { ProductMarketing } from './product-marketing.model';
import { Product } from './product.model';
import { PunchMarketingHistory } from './punch-marketing-history.model';
import { RatingSetting } from './rating-setting.model';
import { ReferralSetting } from './referral-setting.model';
import { RequestArea } from './request-area.model';
import { RiderReview } from './rider-review.model';
import { Role } from './role.model';
import { Setting } from './setting.model';
import { ShopAccessControl } from './shop-access-control.model';
import { ShopCategory } from './shop-category.model';
import { ShopMealPlan } from './shop-meal-plan.model';
import { ShopReview } from './shop-review.model';
import { Shop } from './shop.model';
import { SubscriptionSetting } from './subscription-setting.model';
import { Subscription } from './subscription.model';
import { Tag } from './tag.model';
import { Zone } from './zone.model';
import { Buy1Get1Marketing } from './providers/buy1-get1-marketing.model';
import {
	CardType,
	CoreAuthIdentityType,
	CouponType,
	MarketingType,
	OrderType,
	PayoutType,
} from '../../../utilities/enum';
import { CustomCoupon } from './providers/custom-coupon.model';
import { DiscountMarketing } from './providers/discount-marketing.model';
import { FeaturedMarketing } from './providers/featured-marketing.model';
import { FreeDeliveryMarketing } from './providers/free-delivery-marketing.model';
import { GlobalCoupon } from './providers/global-coupon.model';
import { IndividualStoreCoupon } from './providers/individual-store-coupon.model';
import { IndividualUserCoupon } from './providers/individual-user-coupon.model';
import { LoyaltyPointMarketing } from './providers/loyalty-point-marketing.model';
import { PunchMarketing } from './providers/punch-marketing.model';
import { ReferralCodeCoupon } from './providers/referral-code-coupon.model';
import { ReferralRewardCoupon } from './providers/referral-reward-coupon.model';
import { Notification } from './notification.model';
import { CoreAuthIdentity } from './core-auth-identity.model';
import { CoreEmailAuthIdentity } from './providers/core-email-auth-identity.model';
import { CorePhoneAuthIdentity } from './providers/core-phone-auth-identity.model';
import { CoreGoogleAuthIdentity } from './providers/core-google-auth-identity.model';
import { CoreAppleAuthIdentity } from './providers/core-apple-auth-identity.model';
import { CoreUser } from './core-user.model';
import { Card } from './card.model';
import { AreebaCard } from './providers/areeba-card.model';
import { RiderTracking } from './rider-tracking.model';
import { Rider } from './rider.model';
import { RiderTimeout } from './rider-timeout.model';
import { User } from './user.model';
import { Cart } from './cart.model';
import { LineItem } from './line-item.model';
import { CartParticipant } from './cart-participant.model';
import { Gallery } from './gallery.model';
import { Order } from './order.model';
import { RegularOrder } from './providers/regular-order.model';
import { CourierOrder } from './providers/courier-order.model';
import { OrderDelivery } from './order-delivery.model';
import { FinanceSettlement } from './finance-settlement.model';
import { DefaultChat } from './default-chat.model';
import { TermsAndConditions } from './terms-and-conditions.model';
import { SupportReason } from './support-reason.model';
import { CancellationReason } from './cancellation-reason.model';
import { Payout } from './payout.model';
import { Reward } from './reward.model';
import { Ticket } from './ticket.model';
import { Message } from './message.model';
import { AgentPerformance } from './agent-performance.model';
import { Chatroom } from './chat-room.model';
import { initializeRefreshTokenModel } from "../../auth";
import { ServiceParent } from './service-parent.model';
import { Vendor } from './vendor.model';
import { VendorAccessControl } from './vendor-access-control.model';
import { ServiceCategory } from './service-category.model';
import { ServicePackage } from './service-package.model';
import { Professional } from './professional.model';
import { ServiceOrder } from './service-order.model';
import { ProfessionalReview } from './professional-review.model';
import { ProfessionalSchedule } from './professional-schedule';
import { Service } from './service.model'
import { TicketAction } from './ticket-action.model';
import { ServiceCart } from './service-cart.model';
import { ShopCourierOrder } from './providers/shop-courier.model';

// Regular models (using standard getModelForClass)
export const ActivityLogModel: ReturnModelType<typeof ActivityLog> = getModelForClass(ActivityLog);
export * from './activity-log.model';

export const AdminAccessControlModel: ReturnModelType<typeof AdminAccessControl> =
	getModelForClass(AdminAccessControl);
export * from './admin-access-control.model';

export const AdminModel: ReturnModelType<typeof Admin> = getModelForClass(Admin);
export * from './admin.model';

export const UserAppSectionSettingModel: ReturnModelType<typeof UserAppSectionSetting> =
	getModelForClass(UserAppSectionSetting);
export * from './user-app-section-setting.model';

export const AttributeModel: ReturnModelType<typeof Attribute> = getModelForClass(Attribute);
export * from './attribute.model';

export const BannerModel: ReturnModelType<typeof Banner> = getModelForClass(Banner);
export * from './banner.model';

export const BOBFinanceModel: ReturnModelType<typeof BOBFinance> = getModelForClass(BOBFinance);
export * from './bob-finance.model';

export const BrandModel: ReturnModelType<typeof Brand> = getModelForClass(Brand);
export * from './brand.model';

// Global models - will be set after initGlobalConnection()
let actualCardModel: ReturnModelType<typeof Card> | null = null;
let actualCoreAuthIdentityModel: ReturnModelType<typeof CoreAuthIdentity> | null = null;
let actualCoreUserModel: ReturnModelType<typeof CoreUser> | null = null;
let actualRoleModel: ReturnModelType<typeof Role> | null = null;

// Global discriminator models - will be set after initGlobalConnection()
let actualAreebaCardModel: ReturnModelType<typeof AreebaCard> | null = null;
let actualCoreEmailAuthIdentityModel: ReturnModelType<typeof CoreEmailAuthIdentity> | null = null;
let actualCorePhoneAuthIdentityModel: ReturnModelType<typeof CorePhoneAuthIdentity> | null = null;
let actualCoreGoogleAuthIdentityModel: ReturnModelType<typeof CoreGoogleAuthIdentity> | null = null;
let actualCoreAppleAuthIdentityModel: ReturnModelType<typeof CoreAppleAuthIdentity> | null = null;

// Export getter functions for global models
export function getCardModel(): ReturnModelType<typeof Card> {
	if (!actualCardModel) throw new Error('Card model not initialized yet. Call initGlobalConnection() first.');
	return actualCardModel;
}

export function getAreebaCardModel(): ReturnModelType<typeof AreebaCard> {
	if (!actualAreebaCardModel) throw new Error('AreebaCard model not initialized yet. Call initGlobalConnection() first.');
	return actualAreebaCardModel;
}

export function getCoreAuthIdentityModel(): ReturnModelType<typeof CoreAuthIdentity> {
	if (!actualCoreAuthIdentityModel) throw new Error('CoreAuthIdentity model not initialized yet. Call initGlobalConnection() first.');
	return actualCoreAuthIdentityModel;
}

export function getCoreEmailAuthIdentityModel(): ReturnModelType<typeof CoreEmailAuthIdentity> {
	if (!actualCoreEmailAuthIdentityModel) throw new Error('CoreEmailAuthIdentity model not initialized yet. Call initGlobalConnection() first.');
	return actualCoreEmailAuthIdentityModel;
}

export function getCorePhoneAuthIdentityModel(): ReturnModelType<typeof CorePhoneAuthIdentity> {
	if (!actualCorePhoneAuthIdentityModel) throw new Error('CorePhoneAuthIdentity model not initialized yet. Call initGlobalConnection() first.');
	return actualCorePhoneAuthIdentityModel;
}

export function getCoreGoogleAuthIdentityModel(): ReturnModelType<typeof CoreGoogleAuthIdentity> {
	if (!actualCoreGoogleAuthIdentityModel) throw new Error('CoreGoogleAuthIdentity model not initialized yet. Call initGlobalConnection() first.');
	return actualCoreGoogleAuthIdentityModel;
}

export function getCoreAppleAuthIdentityModel(): ReturnModelType<typeof CoreAppleAuthIdentity> {
	if (!actualCoreAppleAuthIdentityModel) throw new Error('CoreAppleAuthIdentity model not initialized yet. Call initGlobalConnection() first.');
	return actualCoreAppleAuthIdentityModel;
}

export function getCoreUserModel(): ReturnModelType<typeof CoreUser> {
	if (!actualCoreUserModel) throw new Error('CoreUser model not initialized yet. Call initGlobalConnection() first.');
	return actualCoreUserModel;
}

export function getRoleModel(): ReturnModelType<typeof Role> {
	if (!actualRoleModel) throw new Error('Role model not initialized yet. Call initGlobalConnection() first.');
	return actualRoleModel;
}

// Function to initialize all global models (called from initGlobalConnection)
export function initializeGlobalModels(globalConnection: any) {
	// Initialize base global models
	actualCardModel = getModelForClass(Card, { existingConnection: globalConnection });
	actualCoreAuthIdentityModel = getModelForClass(CoreAuthIdentity, { existingConnection: globalConnection });
	actualCoreUserModel = getModelForClass(CoreUser, { existingConnection: globalConnection });
	actualRoleModel = getModelForClass(Role, { existingConnection: globalConnection });

	// Initialize discriminator models
	actualAreebaCardModel = getDiscriminatorModelForClass(
		actualCardModel,
		AreebaCard,
		CardType.AREEBA,
		{ existingConnection: globalConnection }
	);

	actualCoreEmailAuthIdentityModel = getDiscriminatorModelForClass(
		actualCoreAuthIdentityModel,
		CoreEmailAuthIdentity,
		CoreAuthIdentityType.EMAIL,
		{ existingConnection: globalConnection }
	);

	actualCorePhoneAuthIdentityModel = getDiscriminatorModelForClass(
		actualCoreAuthIdentityModel,
		CorePhoneAuthIdentity,
		CoreAuthIdentityType.PHONE,
		{ existingConnection: globalConnection }
	);

	actualCoreGoogleAuthIdentityModel = getDiscriminatorModelForClass(
		actualCoreAuthIdentityModel,
		CoreGoogleAuthIdentity,
		CoreAuthIdentityType.GOOGLE,
		{ existingConnection: globalConnection }
	);

	actualCoreAppleAuthIdentityModel = getDiscriminatorModelForClass(
		actualCoreAuthIdentityModel,
		CoreAppleAuthIdentity,
		CoreAuthIdentityType.APPLE,
		{ existingConnection: globalConnection }
	);

	initializeRefreshTokenModel(globalConnection);

	console.log('✅ All global models initialized');
}

export * from './card.model';
export * from './providers/areeba-card.model';

export const CartModel: ReturnModelType<typeof Cart> = getModelForClass(Cart);
export * from './cart.model';

export const CartParticipantModel: ReturnModelType<typeof CartParticipant> =
	getModelForClass(CartParticipant);
export * from './cart-participant.model';

export const CategoryModel: ReturnModelType<typeof Category> = getModelForClass(Category);
export * from './category.model';

export * from './core-auth-identity.model';
export * from './providers/core-apple-auth-identity.model';
export * from './providers/core-email-auth-identity.model';
export * from './providers/core-google-auth-identity.model';
export * from './providers/core-phone-auth-identity.model';
export * from './core-user.model';
export * from './role.model';

export const CounterModel: ReturnModelType<typeof Counter> = getModelForClass(Counter);
export * from './counter.model';

export const CouponModel: ReturnModelType<typeof Coupon> = getModelForClass(Coupon);
export const CustomCouponModel: ReturnModelType<typeof CustomCoupon> = getDiscriminatorModelForClass(
	CouponModel,
	CustomCoupon,
	CouponType.CUSTOM_COUPON
);
export const GlobalCouponModel: ReturnModelType<typeof GlobalCoupon> = getDiscriminatorModelForClass(
	CouponModel,
	GlobalCoupon,
	CouponType.GLOBAL
);
export const IndividualStoreCouponModel: ReturnModelType<typeof IndividualStoreCoupon> =
	getDiscriminatorModelForClass(CouponModel, IndividualStoreCoupon, CouponType.INDIVIDUAL_STORE);
export const IndividualUserCouponModel: ReturnModelType<typeof IndividualUserCoupon> =
	getDiscriminatorModelForClass(CouponModel, IndividualUserCoupon, CouponType.INDIVIDUAL_USER);
export const ReferralCodeCouponModel: ReturnModelType<typeof ReferralCodeCoupon> =
	getDiscriminatorModelForClass(CouponModel, ReferralCodeCoupon, CouponType.REFERRAL_CODE);
export const ReferralRewardCouponModel: ReturnModelType<typeof ReferralRewardCoupon> =
	getDiscriminatorModelForClass(CouponModel, ReferralRewardCoupon, CouponType.REFERRAL_REWARD);
export * from './coupon.model';
export * from './providers/custom-coupon.model';
export * from './providers/global-coupon.model';
export * from './providers/individual-store-coupon.model';
export * from './providers/individual-user-coupon.model';
export * from './providers/referral-code-coupon.model';
export * from './providers/referral-reward-coupon.model';

export const DealSettingModel: ReturnModelType<typeof DealSetting> = getModelForClass(DealSetting);
export * from './deal-setting.model';

export const DishModel: ReturnModelType<typeof Dish> = getModelForClass(Dish);
export * from './dish.model';

export const FaqModel: ReturnModelType<typeof Faq> = getModelForClass(Faq);
export * from './faq.model';

export const FavouriteModel: ReturnModelType<typeof Favourite> = getModelForClass(Favourite);
export * from './favourite.model';

export const FeaturedSettingModel: ReturnModelType<typeof FeaturedSetting> =
	getModelForClass(FeaturedSetting);
export * from './featured-setting.model';

export const FilterContainerModel: ReturnModelType<typeof FilterContainer> =
	getModelForClass(FilterContainer);
export * from './filter-container.model';

export const FinanceSettlementModel: ReturnModelType<typeof FinanceSettlement> =
	getModelForClass(FinanceSettlement);
export * from './finance-settlement.model';

export const GalleryModel: ReturnModelType<typeof Gallery> = getModelForClass(Gallery);
export * from './gallery.model';

export const LineItemModel: ReturnModelType<typeof LineItem> = getModelForClass(LineItem);
export * from './line-item.model';

export const ListContainerModel: ReturnModelType<typeof ListContainer> = getModelForClass(ListContainer);
export * from './list-container.model';

export const LoyaltyPointCategoryModel: ReturnModelType<typeof LoyaltyPointCategory> =
	getModelForClass(LoyaltyPointCategory);
export * from './loyalty-point-category.model';

export const LoyaltyPointSettingModel: ReturnModelType<typeof LoyaltyPointSetting> =
	getModelForClass(LoyaltyPointSetting);
export * from './loyalty-point-setting.model';

export const MarketingModel: ReturnModelType<typeof Marketing> = getModelForClass(Marketing);
export const Buy1Get1MarketingModel: ReturnModelType<typeof Buy1Get1Marketing> =
	getDiscriminatorModelForClass(MarketingModel, Buy1Get1Marketing, MarketingType.BUY1GET1);
export const DiscountMarketingModel: ReturnModelType<typeof DiscountMarketing> =
	getDiscriminatorModelForClass(MarketingModel, DiscountMarketing, MarketingType.DISCOUNT);
export const FeaturedMarketingModel: ReturnModelType<typeof FeaturedMarketing> =
	getDiscriminatorModelForClass(MarketingModel, FeaturedMarketing, MarketingType.FEATURED);
export const FreeDeliveryMarketingModel: ReturnModelType<typeof FreeDeliveryMarketing> =
	getDiscriminatorModelForClass(MarketingModel, FreeDeliveryMarketing, MarketingType.FREE_DELIVERY);
export const LoyaltyPointMarketingModel: ReturnModelType<typeof LoyaltyPointMarketing> =
	getDiscriminatorModelForClass(MarketingModel, LoyaltyPointMarketing, MarketingType.LOYALTY_POINT);
export const PunchMarketingModel: ReturnModelType<typeof PunchMarketing> = getDiscriminatorModelForClass(
	MarketingModel,
	PunchMarketing,
	MarketingType.PUNCH_MARKETING
);
export * from './marketing.model';
export * from './providers/buy1-get1-marketing.model';
export * from './providers/discount-marketing.model';
export * from './providers/featured-marketing.model';
export * from './providers/free-delivery-marketing.model';
export * from './providers/loyalty-point-marketing.model';
export * from './providers/punch-marketing.model';

export const MealPlanModel: ReturnModelType<typeof MealPlan> = getModelForClass(MealPlan);
export * from './meal-plan.model';

export const NotificationModel: ReturnModelType<typeof Notification> = getModelForClass(Notification);
export * from './notification.model';

export const NutritionModel: ReturnModelType<typeof Nutrition> = getModelForClass(Nutrition);
export * from './nutrition.model';

export const OrderModel: ReturnModelType<typeof Order> = getModelForClass(Order);
export const RegularOrderModel: ReturnModelType<typeof RegularOrder> = getDiscriminatorModelForClass(
	OrderModel,
	RegularOrder,
	OrderType.REGULAR
);
export const CourierOrderModel: ReturnModelType<typeof CourierOrder> = getDiscriminatorModelForClass(
	OrderModel,
	CourierOrder,
	OrderType.COURIER
);

export const ShopCourierOrderModel: ReturnModelType<typeof ShopCourierOrder> = getDiscriminatorModelForClass(
	OrderModel,
	ShopCourierOrder,
	OrderType.SHOP_COURIER
);

export * from './order.model';
export * from './providers/regular-order.model';
export * from './providers/courier-order.model';
export * from './providers/shop-courier.model';

export const OrderDeliveryModel: ReturnModelType<typeof OrderDelivery> = getModelForClass(OrderDelivery);
export * from './order-delivery.model';

export const ParentModel: ReturnModelType<typeof Parent> = getModelForClass(Parent);
export * from './parent.model';

export const PayoutModel: ReturnModelType<typeof Payout> = getModelForClass(Payout);
export const ShopPayoutModel: ReturnModelType<typeof ShopPayout> = getDiscriminatorModelForClass(
	PayoutModel,
	ShopPayout,
	PayoutType.SHOP
);
export const RiderPayoutModel: ReturnModelType<typeof RiderPayout> = getDiscriminatorModelForClass(
	PayoutModel,
	RiderPayout,
	PayoutType.RIDER
);
export * from './payout.model';
export * from './providers/shop-payout.model';
export * from './providers/rider-payout.model';

export const ProductMarketingModel: ReturnModelType<typeof ProductMarketing> =
	getModelForClass(ProductMarketing);
export * from './product-marketing.model';

export const ProductModel: ReturnModelType<typeof Product> = getModelForClass(Product);
export * from './product.model';

export const PunchMarketingHistoryModel: ReturnModelType<typeof PunchMarketingHistory> =
	getModelForClass(PunchMarketingHistory);
export * from './punch-marketing-history.model';

export const RatingSettingModel: ReturnModelType<typeof RatingSetting> = getModelForClass(RatingSetting);
export * from './rating-setting.model';

export const ReferralSettingModel: ReturnModelType<typeof ReferralSetting> =
	getModelForClass(ReferralSetting);
export * from './referral-setting.model';

export const RequestAreaModel: ReturnModelType<typeof RequestArea> = getModelForClass(RequestArea);
export * from './request-area.model';

export const RiderReviewModel: ReturnModelType<typeof RiderReview> = getModelForClass(RiderReview);
export * from './rider-review.model';

export const RiderTimeoutModel: ReturnModelType<typeof RiderTimeout> = getModelForClass(RiderTimeout);
export * from './rider-timeout.model';

export const RiderTrackingModel: ReturnModelType<typeof RiderTracking> = getModelForClass(RiderTracking);
export * from './rider-tracking.model';

export const RiderModel: ReturnModelType<typeof Rider> = getModelForClass(Rider);
export * from './rider.model';

export const SettingModel: ReturnModelType<typeof Setting> = getModelForClass(Setting);
export * from './setting.model';

export const ShopAccessControlModel: ReturnModelType<typeof ShopAccessControl> =
	getModelForClass(ShopAccessControl);
export * from './shop-access-control.model';

export const ShopCategoryModel: ReturnModelType<typeof ShopCategory> = getModelForClass(ShopCategory);
export * from './shop-category.model';

export const ShopMealPlanModel: ReturnModelType<typeof ShopMealPlan> = getModelForClass(ShopMealPlan);
export * from './shop-meal-plan.model';

export const ShopReviewModel: ReturnModelType<typeof ShopReview> = getModelForClass(ShopReview);
export * from './shop-review.model';

export const ShopModel: ReturnModelType<typeof Shop> = getModelForClass(Shop);
export * from './shop.model';

export const SubscriptionSettingModel: ReturnModelType<typeof SubscriptionSetting> =
	getModelForClass(SubscriptionSetting);
export * from './subscription-setting.model';

export const SubscriptionModel: ReturnModelType<typeof Subscription> = getModelForClass(Subscription);
export * from './subscription.model';

export const TagModel: ReturnModelType<typeof Tag> = getModelForClass(Tag);
export * from './tag.model';

export const UserModel: ReturnModelType<typeof User> = getModelForClass(User);
export * from './user.model';

export const ZoneModel: ReturnModelType<typeof Zone> = getModelForClass(Zone);
export * from './zone.model';

export const DefaultChatModel: ReturnModelType<typeof DefaultChat> = getModelForClass(DefaultChat);
export * from './default-chat.model';

export const TermsAndConditionsModel: ReturnModelType<typeof TermsAndConditions> =
	getModelForClass(TermsAndConditions);
export * from './terms-and-conditions.model';

export const SupportReasonModel: ReturnModelType<typeof SupportReason> = getModelForClass(SupportReason);
export * from './support-reason.model';

export const CancellationReasonModel: ReturnModelType<typeof CancellationReason> =
	getModelForClass(CancellationReason);
export * from './cancellation-reason.model';

export * from './embedded/trip-leg.mode';
export * from './embedded/rider-assignment-model';

export const RewardModel: ReturnModelType<typeof Reward> = getModelForClass(Reward);
export * from './reward.model';

export const TicketModel: ReturnModelType<typeof Ticket> = getModelForClass(Ticket);
export * from './ticket.model';

export const MessageModel: ReturnModelType<typeof Message> = getModelForClass(Message);
export * from './message.model';

export const AgentPerformanceModel: ReturnModelType<typeof AgentPerformance> =
	getModelForClass(AgentPerformance);
export * from './agent-performance.model';

export const ChatroomModel: ReturnModelType<typeof Chatroom> = getModelForClass(Chatroom);
export * from './chat-room.model';

export * from './embedded/chat-participant.model';

export const ServiceModel: ReturnModelType<typeof Service> = getModelForClass(Service);
export * from './service.model'

export const ServiceParentModel: ReturnModelType<typeof ServiceParent> = getModelForClass(ServiceParent);
export * from './service-parent.model';

export const VendorModel: ReturnModelType<typeof Vendor> = getModelForClass(Vendor);
export * from './vendor.model';

export const VendorAccessControlModel: ReturnModelType<typeof VendorAccessControl> = getModelForClass(VendorAccessControl);
export * from './vendor-access-control.model';

export const ServiceCategoryModel: ReturnModelType<typeof ServiceCategory> = getModelForClass(ServiceCategory);
export * from './service-category.model';

export const ServicePackageModel: ReturnModelType<typeof ServicePackage> = getModelForClass(ServicePackage);
export * from './service-package.model';

export const ProfessionalModel: ReturnModelType<typeof Professional> = getModelForClass(Professional)
export * from './professional.model'

export const ServiceCartModel: ReturnModelType<typeof ServiceCart> = getModelForClass(ServiceCart);
export * from './service-cart.model';

export const ServiceLineItemModel: ReturnModelType<typeof ServiceLineItem> = getModelForClass(ServiceLineItem);
export * from './service-line-item.model';


export const ServiceOrderModel: ReturnModelType<typeof ServiceOrder> = getModelForClass(ServiceOrder)
export * from './service-order.model'

export const ProfessionalReviewModel: ReturnModelType<typeof ProfessionalReview> = getModelForClass(ProfessionalReview)
export * from './professional-review.model'

export const ProfessionalScheduleModel: ReturnModelType<typeof ProfessionalSchedule> = getModelForClass(ProfessionalSchedule)
export * from './professional-schedule'

export const TicketActionModel: ReturnModelType<typeof TicketAction> = getModelForClass(TicketAction);
export * from './ticket-action.model';