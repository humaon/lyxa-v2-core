import { modelOptions, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { SettingsReasonStatus, CancellationReasonTypeEnum, SupportReasonTypeEnum } from '../../../utilities/enum';

@modelOptions({ schemaOptions: { collection: 'cancellation-reasons' } })
export class CancellationReason extends TimeStamps {
    @prop({ required: true, type: String })
    public reason: string;

    @prop({ required: true, type: String, enum: CancellationReasonTypeEnum })
    public reasonType: CancellationReasonTypeEnum;

    @prop({ required: true, type: String, enum: SettingsReasonStatus })
    public status: SettingsReasonStatus;
}
