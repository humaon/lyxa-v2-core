import { modelOptions, prop, Severity, mongoose, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { UpdatedField } from '../../../utilities/enum';
import { Admin } from './admin.model';

@modelOptions({
	schemaOptions: { collection: 'activityLogs' },
	options: {
		allowMixed: Severity.ALLOW,
	},
})
export class ActivityLog extends TimeStamps {
	@prop({ required: true, ref: () => Admin })
	public admin!: Ref<Admin>;

	@prop({ required: true, type: String, enum: UpdatedField })
	public updatedField!: UpdatedField;

	@prop({ required: true, type: mongoose.Schema.Types.Mixed })
	public oldDocument!: any;

	@prop({ required: true, type: mongoose.Schema.Types.Mixed })
	public newDocument!: any;
}
