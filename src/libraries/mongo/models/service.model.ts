import { Index, modelOptions, prop, Ref } from "@typegoose/typegoose";
import { TimeStamps } from "@typegoose/typegoose/lib/defaultClasses";


@Index({ name: 1 }, { unique: true, partialFilterExpression : { deletedAt: null }})
@modelOptions({ schemaOptions: { collection : 'services' }})
export class Service extends TimeStamps {
    @prop({ required: true, type: String })
    public name!: string;

    @prop({ ref: () => Service })
    public parentService?: Ref<Service>

    @prop({ type: String })
    public image?: string;
}