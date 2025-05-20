import { prop } from '@typegoose/typegoose';
import { PlusSettingsPackageType } from '../../../../utilities/enum';

export class PlusSettings {
	@prop({ required: true, type: String, enum: PlusSettingsPackageType })
	public packageType: PlusSettingsPackageType;

	@prop({ type: Number, required: true })
	public amount: number;

	@prop({ type: Boolean, default: true })
	public isActive: boolean;
}
