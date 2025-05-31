import { modelOptions, prop, pre } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { SettingsReasonStatus, SupportReasonTypeEnum } from '../../../utilities/enum';
import { SupportReasonInfo } from './embedded/support-reason-info.model';
import { SupportReasonModel } from '.';

@modelOptions({ schemaOptions: { collection: 'supportReasons' } })
@pre<SupportReason>('save', async function (next) {
    // Only set sortingOrder if it's a new document or sortingOrder is not set
    if (this.isNew || typeof this.sortingOrder === 'undefined') {
        try {
            // Find the maximum sortingOrder for tags with the same itemType that aren't deleted
            const maxSortingOrder = await SupportReasonModel.aggregate<{ maxSortingOrder: number }>([
                {
                    $match: {
                        reasonType: this.reasonType,
                        status: SettingsReasonStatus.ACTIVE,
                        deletedAt: null,
                    },
                },
                {
                    $group: {
                        _id: null,
                        maxSortingOrder: { $max: '$sortingOrder' },
                    },
                },
            ]).exec();

            // Set the new sortingOrder to max + 1 (or 0 if no items found)
            this.sortingOrder = (maxSortingOrder[0]?.maxSortingOrder ?? -1) + 1;
        } catch (error) {
            return next(error as Error);
        }
    }
    next();
})
export class SupportReason extends TimeStamps {
    @prop({ required: true, type: () => SupportReasonInfo })
    public reason: SupportReasonInfo;

    @prop({ required: true, type: String, enum: SupportReasonTypeEnum })
    public reasonType: SupportReasonTypeEnum;

    @prop({ required: true, type: String, enum: SettingsReasonStatus })
    public status: SettingsReasonStatus;

    @prop({ type: Number })
	public sortingOrder?: number;
}
