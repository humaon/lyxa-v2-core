import { modelOptions, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { RewardedToTypeEnum, Status } from '../../../utilities/enum';

@modelOptions({ schemaOptions: { collection: 'rewards' } })
export class Reward extends TimeStamps {
    @prop({ required: true, type: String })
    public name!: string;

    @prop({
        required: true,
        type: String
    })
    public image!: string;

    @prop({ required: true, type: Number })
    public prize_amount!: number;

    @prop({ required: true, type: Number })
    public target!: number;

    @prop({ required: true, type: Date })
    public reward_month!: Date;

    @prop({ type: Object })
    public duration?: {
        from: Date;
        to: Date;
    };

    @prop({ required: true, type: String, enum: RewardedToTypeEnum })
    public type!: RewardedToTypeEnum;

    @prop({ required: true, type: String, enum: Status, default: Status.ACTIVE })
    public status!: Status

    @prop({ type: String })
    public description?: string;
}
