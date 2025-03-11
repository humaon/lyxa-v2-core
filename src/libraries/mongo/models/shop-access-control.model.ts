import { modelOptions, prop, Ref, getModelForClass, pre, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import bcrypt from 'bcryptjs';
import { ShopRole } from '../../../utilities/enum';
import { Parent } from './parent.model';
import { Shop } from './shop.model';

@pre<ShopAccessControl>('save', async function (next) {
	if (this.isModified('password')) {
		const salt = await bcrypt.genSalt(10);
		this.password = await bcrypt.hash(this.password, salt);
	}
	next();
})
@modelOptions({ schemaOptions: { collection: 'shopAccessControls' } })
export class ShopAccessControl extends TimeStamps {
	@prop({ required: true, type: String, unique: true })
	public email!: string;

	@prop({ required: true, type: String })
	public password!: string;

	@prop({ required: true, ref: () => Parent })
	public parent!: Ref<Parent>;

	@prop({ required: true, ref: () => Shop })
	public shops!: Ref<Shop>[];

	@prop({ required: true, type: String, enum: ShopRole })
	public role!: ShopRole;
}

export const ShopAccessControlModel: ReturnModelType<typeof ShopAccessControl> =
	getModelForClass(ShopAccessControl);
