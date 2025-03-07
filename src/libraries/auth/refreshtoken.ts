import { prop, getModelForClass, modelOptions, index, Severity, DocumentType, ReturnModelType } from '@typegoose/typegoose';
import { TimeStamps } from '@typegoose/typegoose/lib/defaultClasses';
import { getLibraries } from '../../index';
import {AuthEntityType, RefreshTokenModel} from "./index";

@modelOptions({
    schemaOptions: {
        collection: 'refresh_tokens',
        autoCreate: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    },
    options: {
        allowMixed: Severity.ALLOW // Allow mixed types for metadata
    }
})
@index({ token: 1 }, { unique: true })
@index({ entityId: 1, entityType: 1 })
@index({ isRevoked: 1 })
export class RefreshToken extends TimeStamps {
    @prop({ required: true, type: () => String, unique: true })
    public token!: string;

    @prop({ required: true, type: () => String })
    public entityId!: string;

    @prop({
        required: true,
        type: () => String,
        enum: AuthEntityType
    })
    public entityType!: AuthEntityType;

    @prop({ required: false, type: () => Date })
    public expiresAt?: Date | null;

    @prop({ required: true, type: () => Boolean, default: false })
    public isRevoked!: boolean;

    @prop({ required: false, type: () => Object })
    public metadata?: Record<string, unknown>;

    /**
     * Static method to find a valid token
     */
    public static async findValidToken(
        this: ReturnModelType<typeof RefreshToken>,
        token: string
    ): Promise<DocumentType<RefreshToken> | null> {
        const query: any = { token, isRevoked: false };

        // Only check expiration if token has an expiration date
        query.$or = [
            { expiresAt: { $exists: false } },
            { expiresAt: null },
            { expiresAt: { $gt: new Date() } }
        ];

        return this.findOne(query);
    }

    /**
     * Static method to revoke all tokens for an entity
     */
    public static async revokeAllForEntity(
        this: ReturnModelType<typeof RefreshToken>,
        entityId: string,
        entityType: AuthEntityType
    ): Promise<number> {
        const result = await this.updateMany(
            { entityId, entityType, isRevoked: false },
            { isRevoked: true }
        );

        return result.modifiedCount;
    }

    /**
     * Check if this token is expired
     */
    public isExpired(): boolean {
        if (!this.expiresAt) return false;
        return new Date() > this.expiresAt;
    }

    /**
     * Static method to clean up old expired tokens
     * Call this periodically to keep your database clean
     */
    public static async cleanupExpiredTokens(
        this: ReturnModelType<typeof RefreshToken>,
        olderThan?: Date
    ): Promise<number> {
        const cutoffDate = olderThan || new Date();

        const result = await this.deleteMany({
            expiresAt: { $ne: null, $lt: cutoffDate },
            isRevoked: true // Only delete tokens that are both expired and already revoked
        });

        return result.deletedCount;
    }
}
