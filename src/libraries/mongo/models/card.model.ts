import {modelOptions, prop, Ref} from "@typegoose/typegoose";
import {TimeStamps} from "@typegoose/typegoose/lib/defaultClasses";
import {CoreUser} from "./core-user.model";
import {Parent} from "./parent.model";

export enum CardType {
    AREEBA = "AREEBA"
}

export enum CardUserType {
    PARENT = "parent",
    ADMIN = "admin",
    USER = "user"
}

@modelOptions({
    schemaOptions: {
        collection: 'cards',
        timestamps: true,
        discriminatorKey: 'cardType'
    }
})
export class Card extends TimeStamps {
    @prop({ type: String, enum: CardType })
    public cardType: CardType;

    @prop({ ref: () => CoreUser })
    public coreUser?: Ref<CoreUser>;

    @prop({ ref: () => Parent })
    public parent?: Ref<Parent>;

    @prop({ type: String, enum: CardUserType })
    public userType?: CardUserType;

    @prop({ type: String })
    public nameOfCard?: string;

    @prop({ type: String, required: true })
    public card_number!: string;

    @prop({ type: String, required: true })
    public cvv!: string;

    @prop({ type: String, required: true })
    public expiry_month!: string;

    @prop({ type: String, required: true })
    public expiry_year!: string;

    @prop({ type: String })
    public expiryDateString?: string;

    @prop({ type: Date })
    public expiryDate?: Date;

    @prop({ type: String, required: true, default: 'NGN' })
    public currency?: string;

    @prop({ type: Boolean, default: false })
    public defaultCard?: boolean;

    @prop({ type: String })
    public cardTypeString?: string;

    @prop({ type: String })
    public security?: string;

    @prop({ type: () => [String] })
    public pins?: string[];

    @prop({ type: String })
    public mode?: string;
}
