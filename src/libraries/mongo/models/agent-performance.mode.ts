import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { Admin } from './admin.model';
import { prop, Ref, modelOptions, index } from '@typegoose/typegoose';

@modelOptions({
    schemaOptions: {
        collection: 'agent-performance',
    },
})
@index({ admin: 1 }, { unique: true })
@index({ totalScore: -1 })
export class AgentPerformance extends TimeStamps {
    @prop({ ref: () => Admin, required: true, unique: true })
    public admin!: Ref<Admin>;

    @prop({ type: Number, default: 0, min: 0, max: 5 })
    public rating: number = 0;

    @prop({ type: Number, default: 0, min: 0 })
    public totalTicketsAssigned: number = 0;

    @prop({ type: Number, default: 0, min: 0 })
    public totalTicketsOngoing: number = 0;

    @prop({ type: Number, default: 0, min: 0 })
    public totalTicketsClosed: number = 0;

    @prop({ type: Number, default: 0, min: 0 })
    public totalTicketsAccepted: number = 0;

    @prop({ type: Number, default: 0, min: 0 })
    public totalTicketsClosedTime: number = 0;

    @prop({ type: Number, default: 0, min: 0, max: 80 })
    public currentTicketsScore: number = 0;

    @prop({ type: Number, default: 0, min: 0, max: 5 })
    public avgTicketClosingTimeScore: number = 0;

    @prop({ type: Number, default: 0, min: 0, max: 5 })
    public acceptanceRateScore: number = 0;

    @prop({ type: Number, default: 0, min: 0, max: 5 })
    public ticketHandlingRankScore: number = 0;

    @prop({ type: Number, default: 0, min: 0, max: 5 })
    public ratingsScore: number = 0;

    @prop({ type: Number, default: 0, min: 0, max: 20 })
    public performanceScore: number = 0;

    @prop({ type: Number, default: 0, min: 0, max: 100 })
    public totalScore: number = 0;

    @prop({ type: Number, default: 0, min: 0, max: 100 })
    public acceptanceRate: number = 0;

    @prop({ type: Number, default: 0, min: 0 })
    public avgTicketClosingTime: number = 0;

    @prop({ type: Number, default: 0, min: 0, max: 100 })
    public ticketHandlingRank: number = 0;

    @prop({ type: Date })
    public lastCalculatedAt?: Date;
}