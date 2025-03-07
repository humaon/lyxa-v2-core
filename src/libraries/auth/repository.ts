import {AuthEntityType, RefreshTokenModel} from "./index";
import {DocumentType} from "@typegoose/typegoose";
import {RefreshToken} from "./refreshtoken";
import {Service} from "typedi";

@Service()
export class TokenRepository {
    /**
     * Save a refresh token
     */
    async saveRefreshToken(token: {
        token: string;
        entityId: string;
        entityType: AuthEntityType;
        expiresAt?: Date | null;
        isRevoked?: boolean;
        metadata?: Record<string, unknown>;
    }): Promise<DocumentType<RefreshToken>> {
        return RefreshTokenModel.create(token);
    }

    /**
     * Find a refresh token by its value
     */
    async findRefreshToken(token: string): Promise<DocumentType<RefreshToken> | null> {
        return RefreshTokenModel.findValidToken(token);
    }

    /**
     * Revoke a specific refresh token
     */
    async revokeRefreshToken(token: string): Promise<boolean> {
        const result = await RefreshTokenModel.updateOne(
            { token },
            { isRevoked: true }
        );

        return result.modifiedCount > 0;
    }

    /**
     * Revoke all refresh tokens for a specific entity
     */
    async revokeAllRefreshTokensForEntity(
        entityId: string,
        entityType: AuthEntityType
    ): Promise<boolean> {
        const count = await RefreshTokenModel.revokeAllForEntity(entityId, entityType);
        return count > 0;
    }

    /**
     * Get all active tokens for an entity
     */
    async getActiveTokensForEntity(
        entityId: string,
        entityType: AuthEntityType
    ): Promise<DocumentType<RefreshToken>[]> {
        return RefreshTokenModel.find({
            entityId,
            entityType,
            isRevoked: false,
            $or: [
                { expiresAt: { $exists: false } },
                { expiresAt: null },
                { expiresAt: { $gt: new Date() } }
            ]
        });
    }

    /**
     * Clean up expired tokens (can be called periodically if needed)
     * Note: MongoDB TTL index will also handle this automatically for tokens with expiresAt
     */
    async cleanupExpiredTokens(olderThan?: Date): Promise<number> {
        return RefreshTokenModel.cleanupExpiredTokens(olderThan);
    }
}
