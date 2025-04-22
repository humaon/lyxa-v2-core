import { index, modelOptions, pre, prop, Ref } from '@typegoose/typegoose';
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
@index({ email: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } })
@modelOptions({ schemaOptions: { collection: 'shopAccessControls' } })
export class ShopAccessControl extends TimeStamps {
	@prop({ required: true, type: String, maxlength: 50 })
	public name!: string;

	@prop({ required: true, type: String })
	public email!: string;

	@prop({ required: true, type: String, minlength: 8 })
	public password!: string;

	@prop({ required: true, ref: () => Parent })
	public parent!: Ref<Parent>;

	@prop({ required: true, ref: () => Shop, default: [] })
	public shops!: Ref<Shop>[];

	@prop({ required: true, type: String, enum: ShopRole })
	public role!: ShopRole;
}
