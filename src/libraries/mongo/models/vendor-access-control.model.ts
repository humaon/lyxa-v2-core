import { index, modelOptions, pre, prop, Ref } from "@typegoose/typegoose";
import { TimeStamps } from "@typegoose/typegoose/lib/defaultClasses";
import { Vendor } from "./vendor.model";
import { VendorRole } from "../../../utilities/enum";
import { hashPassword } from "../../../utilities/common/password";
import { Query } from "mongoose";
import { ServiceParent } from "./service-parent.model";

@pre<VendorAccessControl>('save', async function (next) {
    if (this.isModified('password')) {
        this.password = await hashPassword(this.password)
    }
    next()
})
@pre<Query<any, VendorAccessControl>>('findOneAndUpdate', async function (next) {
    const update = this.getUpdate() as Record<string, any>
    if(update?.password) {
        update.password = await hashPassword(update.password)
        this.setUpdate(update)
    }
    next()
})
@index({ email: 1 }, { unique: true, partialFilterExpression: { deletedAt: null }})
@modelOptions({ schemaOptions: { collection: 'vendorAccessControls'}})
export class VendorAccessControl extends TimeStamps {
    @prop({ required: true, type: String, maxlength: 50})
    public name!: string

    @prop({ required: true, type: String })
    public email!: string

    @prop({ required: true, type: String, minlength: 8 })
    public password!: string

    @prop({ required: true, ref: () => ServiceParent })
    public parent?: Ref<ServiceParent>

    @prop({ ref: () => Vendor, default: []})
    public vendors?: Ref<Vendor>[]

    @prop({ required: true, type: String, enum: VendorRole }) 
    public role!: VendorRole
}