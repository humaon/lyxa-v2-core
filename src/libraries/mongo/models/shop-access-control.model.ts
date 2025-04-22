import { modelOptions, pre, prop, Ref } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Query } from 'mongoose';
import { ShopRole } from '../../../utilities/enum';
import { Parent } from './parent.model';
import { Shop } from './shop.model';
import { hashPassword } from '../../../utilities/common/password';

@pre<ShopAccessControl>('save', async function (next) {
	if (this.isModified('password')) {
		this.password = await hashPassword(this.password);
	}
	next();
})
@pre<Query<any, ShopAccessControl>>('findOneAndUpdate', async function (next) {
	const update = this.getUpdate() as Record<string, any>;
	if (update?.password) {
		update.password = await hashPassword(update.password);
		this.setUpdate(update);
	}
	next();
})
@modelOptions({ schemaOptions: { collection: 'shopAccessControls' } })
export class ShopAccessControl extends TimeStamps {
	@prop({ required: true, type: String, unique: true })
	public email!: string;

	@prop({ required: true, type: String, minlength: 8 })
	public password!: string;

	@prop({ required: true, ref: () => Parent })
	public parent!: Ref<Parent>;

	@prop({ required: true, ref: () => Shop })
	public shops!: Ref<Shop>[];

	@prop({ required: true, type: String, enum: ShopRole })
	public role!: ShopRole;
}
