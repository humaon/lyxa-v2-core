import {prop} from "@typegoose/typegoose";
import {Card} from "./card.model";

export enum AreebaCardStatus {
    PENDING = "PENDING",
    ACTIVE = "ACTIVE"
}

export class AreebaCard extends Card {
    @prop({ type: String })
    public orderId?: string;

    @prop({ type: String })
    public sessionId?: string;

    @prop({ type: String })
    public brand?: string;

    @prop({ type: String })
    public expiry?: string;

    @prop({ type: String })
    public fundingMethod?: string;

    @prop({ type: String })
    public nameOnCard?: string;

    @prop({ type: String })
    public number?: string;

    @prop({ type: String })
    public scheme?: string;

    @prop({ type: String })
    public token?: string;

    @prop({ type: String, enum: AreebaCardStatus, default: AreebaCardStatus.PENDING })
    public status?: AreebaCardStatus;
}
