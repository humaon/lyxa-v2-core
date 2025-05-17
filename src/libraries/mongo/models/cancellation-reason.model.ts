import { modelOptions, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { PayoutSetting } from './embedded/payout-setting.model';
import { ServiceFeeSetting } from './embedded/service-fee-setting.model';


export enum CancellationReasonTypeEnum {
    USER = 'user',
    Courier = 'courier',
    SHOP = 'shop',
    RESOLVE_CHAT = 'resolve_chat',
    LYXA_PLUS_SUBSCRIPTION = 'lyxa_plus_subscription'
}

export enum CancellationReasonStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive'
}

@modelOptions({ schemaOptions: { collection: 'cancellation-reasons' } })
export class CancellationReason extends TimeStamps {
    @prop({ type: String, enum: CancellationReasonTypeEnum })
    public reason: CancellationReasonTypeEnum;

    @prop({ type: ServiceFeeSetting })
    public reasonType: ServiceFeeSetting;

    @prop({ type: String, enum: CancellationReasonStatus })
    public status: CancellationReasonStatus;
}
