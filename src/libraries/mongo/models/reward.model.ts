import { modelOptions, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { RewardEnum } from '../../../utilities/enum';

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

    @prop({ required: true })
    public duration?: {
        from: Date;
        to: Date;
    };

    @prop({ required: true })
    public type!: RewardEnum;

    @prop({ required: true, type: Boolean, default: true })
    public status!: boolean;

    @prop({ type: String })
    public description?: string;
}
