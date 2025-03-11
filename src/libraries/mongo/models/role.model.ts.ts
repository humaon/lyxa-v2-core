import { getModelForClass, modelOptions, prop, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';

@modelOptions({ schemaOptions: { collection: 'roles' } })
export class Role extends TimeStamps {
	@prop({ required: true, type: String })
	public name!: string;

	@prop({ required: true, type: Boolean, default: true })
	public status!: boolean;

	@prop({ type: String })
	public description?: string;
}

export const RoleModel: ReturnModelType<typeof Role> = getModelForClass(Role);
