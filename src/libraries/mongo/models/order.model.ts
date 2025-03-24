import { prop, getModelForClass, Ref, modelOptions, index, Severity, mongoose } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';

@modelOptions({
	schemaOptions: {
		timestamps: true,
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
		collection: 'orders',
	},
	options: {
		allowMixed: Severity.ALLOW,
	},
})
@index({ location: '2dsphere' })
@index({ createdAt: -1 })
@index({ orderStatus: 1, createdAt: -1 })
@index({ cart: 1 })
@index({ user: 1, createdAt: -1 })
@index({ shop: 1, orderStatus: 1 })
@index({ rider: 1, orderStatus: 1 })
export class Order extends TimeStamps {}
