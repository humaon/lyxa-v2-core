import { prop } from '@typegoose/typegoose';

export class DeliveryFeeInformation {
    @prop({ type: Number })
    distance: number;

    @prop({ type: Number })
    charge: number;

    @prop({ type: Number })
    riderCut: number;

    @prop({ type: Number })
    distanceCharge: number;

    @prop({ type: Boolean })
    isShopDelivery: boolean;

    @prop({ type: Boolean })
    isMarketingApplied: boolean;

    @prop({ type: Boolean })
    isMarketingAppliedByCompany: boolean;
}
