import { prop } from "@typegoose/typegoose";
import {
  HolidayWorkStatus,
  WeekDay,
  WorkStatus
} from "../../../../utilities/enum";

class StartEndTime {
  @prop({ required: true, type: String })
  public start!: string;

  @prop({ required: true, type: String })
  public end!: string;
}

export class NormalHour {
  @prop({ required: true, unique: true, type: Number, enum: WeekDay })
  public day!: WeekDay;

  @prop({ required: true, type: String, enum: WorkStatus })
  public status!: WorkStatus;

  @prop({ type: () => [StartEndTime], default: [] })
  public openingHours?: StartEndTime[];
}

export class HolidayHour {
  @prop({ required: true, type: Date })
  public date?: Date;

  @prop({
    required: true,
    type: String,
    enum: HolidayWorkStatus
  })
  public status!: HolidayWorkStatus;

  @prop({ type: StartEndTime })
  public closingHour?: StartEndTime;
}

export class WorkHourSetting {
  @prop({ type: () => [NormalHour], default: [] })
  public normalHours?: NormalHour[];

  @prop({ type: () => [HolidayHour], default: [] })
  public holidayHours?: HolidayHour[];
}
