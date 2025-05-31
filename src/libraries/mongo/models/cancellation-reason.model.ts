import { modelOptions, prop, pre } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import {
    SettingsReasonStatus,
    CancellationReasonTypeEnum
} from '../../../utilities/enum';

@modelOptions({ schemaOptions: { collection: 'cancellationReasons' } })
@pre<CancellationReason>('save', async function (next) {
    try {

        const { CancellationReasonModel } = await import('.');

        if (this.isNew || typeof this.sortingOrder === 'undefined') {
            const [result] = await CancellationReasonModel.aggregate<{ maxSortingOrder: number }>([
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

            this.sortingOrder = (result?.maxSortingOrder ?? -1) + 1;
        }

        next();
    } catch (error) {
        next(error as Error);
    }
})
export class CancellationReason extends TimeStamps {
    @prop({ required: true })
    public reason!: string;

    @prop({ required: true, enum: CancellationReasonTypeEnum })
    public reasonType!: CancellationReasonTypeEnum;

    @prop({ required: true, enum: SettingsReasonStatus })
    public status!: SettingsReasonStatus;

    @prop()
    public sortingOrder?: number;
}
