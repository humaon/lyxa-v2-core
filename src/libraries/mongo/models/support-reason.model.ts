import { modelOptions, pre, prop } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { SettingsReasonStatus, SupportReasonTypeEnum } from '../../../utilities/enum';
import { SupportReasonInfo } from './embedded/support-reason-info.model';


@modelOptions({ schemaOptions: { collection: 'supportReasons' } })
@pre<SupportReason>('save', async function (next) {

  const { SupportReasonModel } = await import('.');

  if (this.isNew || typeof this.sortingOrder === 'undefined') {
    try {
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
