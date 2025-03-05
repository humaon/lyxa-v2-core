import { prop } from "@typegoose/typegoose";
import { WeekDay, WorkStatus } from "../../../utilities/enum";

class StartEndTime {
	@prop({ type: String })
	public start?: string;

	@prop({ type: String })
	public end?: string;
}

export class NormalHour {
	@prop({ required: true, unique: true, type: Number, enum: WeekDay })
	public day!: WeekDay;

	@prop({ required: true, type: String, enum: WorkStatus })
	public status!: WorkStatus;

	@prop({ type: () => [StartEndTime], default: [] })
	public openingHours?: StartEndTime[];
}

type HolidayWorkStatus = Exclude<WorkStatus, WorkStatus.OPEN>;

export class HolidayHour {
	@prop({ type: Date })
	public date?: Date;

	@prop({ required: true, type: String, enum: [WorkStatus.CLOSED, WorkStatus.FULL_DAY] })
	public status!: HolidayWorkStatus;

	@prop({ type: StartEndTime })
	public closingHour?: StartEndTime[];
}

export class WrokHourSetting {
	@prop({ type: () => [NormalHour], default: [] })
	public normalHours?: NormalHour[];

	@prop({ type: () => [HolidayHour], default: [] })
	public holidayHours?: HolidayHour[];
}