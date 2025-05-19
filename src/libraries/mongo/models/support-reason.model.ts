import { modelOptions, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { SettingsReasonStatus, SupportReasonTypeEnum } from '../../../utilities/enum';
import { SupportReasonInfo } from './embedded/support-reason-info.model';

@modelOptions({ schemaOptions: { collection: 'support-reasons' } })
export class SupportReason extends TimeStamps {
    @prop({ required: true, type: () => SupportReasonInfo })
    public reason: SupportReasonInfo;

    @prop({ required: true, type: String, enum: SupportReasonTypeEnum })
    public reasonType: SupportReasonTypeEnum;

    @prop({ required: true, type: String, enum: SettingsReasonStatus })
    public status: SettingsReasonStatus;
}
