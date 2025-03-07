import jwt, { SignOptions, JwtPayload } from "jsonwebtoken";
import {createGlobalModel, getLibraries} from "../../index";
import { EntityContext } from "../trpc/context";
import { randomBytes } from "crypto";
import {getModelForClass} from "@typegoose/typegoose";
import {RefreshToken} from "./refreshtoken";

export enum AuthEntityType {
    USER = "USER",
    SELLER = "SELLER",
    DELIVERY_BOY = "DELIVERY_BOY",
    CRM = "CRM"
}

export enum TokenType {
    ACCESS = "ACCESS",
    REFRESH = "REFRESH"
}

export interface RefreshTokenRecord {
    token: string;
    entityId: string;
    entityType: AuthEntityType;
    expiresAt: Date;
    isRevoked: boolean;
    metadata?: Record<string, unknown>;
}

/**
 * Sign a JWT access token for the given entity (id + type).
 * It will fetch the secret for that entity type and create a token.
 */
export async function signAccessToken(
    entity: { id: string; type: AuthEntityType, parameters: Record<string, unknown> },
    options?: SignOptions
): Promise<string> {
    if (!entity?.type) {
        throw new Error('Entity type is required to sign token');
    }

    const secret = await getLibraries()
        .getSecretsService()
        .getKey(`${entity.type.toUpperCase()}_JWT_TOKEN`);

    if (!secret) {
        throw new Error(`No secret found for entity type ${entity.type}`);
    }

    const payload = {
        id: entity.id,
        type: entity.type,
        parameters: entity.parameters,
        tokenType: TokenType.ACCESS
    };

    const tokenOptions: SignOptions = {
        ...options,
        expiresIn: options?.expiresIn || '1d'
    };

    return jwt.sign(payload, secret, tokenOptions);
}

/**
 * Generate a refresh token for the given entity
 */
export async function generateRefreshToken(
    entity: { id: string; type: AuthEntityType, parameters?: Record<string, unknown> },
    options?: { expiresIn?: string | number }
): Promise<string> {
    const tokenValue = randomBytes(40).toString('hex');

    const expiresIn = options?.expiresIn || '7d';
    const expiresAt = new Date();

    if (typeof expiresIn === 'string') {
        // Parse duration strings like '7d', '30d', etc.
        const match = expiresIn.match(/^(\d+)([smhdwy])$/);
        if (match) {
            const value = parseInt(match[1]);
            const unit = match[2];

            switch (unit) {
                case 's': expiresAt.setSeconds(expiresAt.getSeconds() + value); break;
                case 'm': expiresAt.setMinutes(expiresAt.getMinutes() + value); break;
                case 'h': expiresAt.setHours(expiresAt.getHours() + value); break;
                case 'd': expiresAt.setDate(expiresAt.getDate() + value); break;
                case 'w': expiresAt.setDate(expiresAt.getDate() + (value * 7)); break;
                case 'y': expiresAt.setFullYear(expiresAt.getFullYear() + value); break;
            }
        } else {
            // Default to 7 days if format is invalid
            expiresAt.setDate(expiresAt.getDate() + 7);
        }
    } else if (typeof expiresIn === 'number') {
        // Interpret number as seconds
        expiresAt.setSeconds(expiresAt.getSeconds() + expiresIn);
    }

    await storeRefreshToken({
        token: tokenValue,
        entityId: entity.id,
        entityType: entity.type,
        expiresAt,
        isRevoked: false,
        metadata: entity.parameters
    });

    return tokenValue;
}

/**
 * Store a refresh token in the database
 */
async function storeRefreshToken(tokenRecord: RefreshTokenRecord): Promise<void> {
    const tokenRepository = getLibraries().getAuthTokenRepository();
    await tokenRepository.saveRefreshToken(tokenRecord);
}

/**
 * Verify an access token for the given entity types
 */
export async function verifyAccessToken(entityTypes: AuthEntityType[], token: string): Promise<EntityContext | undefined> {
    for(const entityType of entityTypes) {
        const secret = await getLibraries().getSecretsService().getKey(entityType.toUpperCase() + "_JWT_TOKEN");

        try {
            const decoded = jwt.verify(token, secret!) as EntityContext & { tokenType?: TokenType };

            // Verify this is an access token
            if (decoded.tokenType !== TokenType.ACCESS) {
                continue;
            }

            return decoded;
        } catch(err) {
            // Continue to the next entity type
        }
    }

    return undefined;
}

/**
 * Validate a refresh token and return the associated entity
 */
export async function validateRefreshToken(token: string): Promise<{
    valid: boolean;
    entity?: { id: string; type: AuthEntityType; parameters?: Record<string, unknown> };
}> {
    const tokenRepository = getLibraries().getAuthTokenRepository();
    const storedToken = await tokenRepository.findRefreshToken(token);

    if (!storedToken) {
        return { valid: false };
    }

    if (storedToken.expiresAt && new Date() > storedToken.expiresAt) {
        return { valid: false };
    }

    if (storedToken.isRevoked) {
        return { valid: false };
    }

    return {
        valid: true,
        entity: {
            id: storedToken.entityId,
            type: storedToken.entityType,
            parameters: storedToken.metadata
        }
    };
}

/**
 * Refresh authentication tokens
 * Returns new access and refresh tokens
 */
export async function refreshTokens(refreshToken: string): Promise<{
    accessToken: string;
    refreshToken: string;
    entity: { id: string; type: AuthEntityType };
} | null> {
    // Validate the refresh token
    const validation = await validateRefreshToken(refreshToken);

    if (!validation.valid || !validation.entity) {
        return null;
    }

    await revokeRefreshToken(refreshToken);

    // Create new tokens
    const entity = validation.entity;
    const newAccessToken = await signAccessToken({
        id: entity.id,
        type: entity.type,
        parameters: entity.parameters || {}
    });

    const newRefreshToken = await generateRefreshToken({
        id: entity.id,
        type: entity.type,
        parameters: entity.parameters
    });

    return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
        entity: {
            id: entity.id,
            type: entity.type
        }
    };
}

/**
 * Revoke a refresh token
 */
export async function revokeRefreshToken(token: string): Promise<boolean> {
    const tokenRepository = getLibraries().getAuthTokenRepository();
    return tokenRepository.revokeRefreshToken(token);
}

/**
 * Revoke all refresh tokens for a specific entity
 */
export async function revokeAllRefreshTokens(entityId: string, entityType: AuthEntityType): Promise<boolean> {
    const tokenRepository = getLibraries().getAuthTokenRepository();
    return tokenRepository.revokeAllRefreshTokensForEntity(entityId, entityType);
}

/**
 * Sign both access and refresh tokens - utility for initial login/authentication
 */
export async function signTokenPair(
    entity: { id: string; type: AuthEntityType; parameters?: Record<string, unknown> },
    options?: { accessTokenOptions?: SignOptions; refreshTokenExpiresIn?: string | number }
): Promise<{
    accessToken: string;
    refreshToken: string;
}> {
    const accessToken = await signAccessToken({
        id: entity.id,
        type: entity.type,
        parameters: entity.parameters || {}
    }, options?.accessTokenOptions);

    const refreshToken = await generateRefreshToken({
        id: entity.id,
        type: entity.type,
        parameters: entity.parameters
    }, { expiresIn: options?.refreshTokenExpiresIn });

    return {
        accessToken,
        refreshToken
    };
}

/**
 * Handle the refresh token validation and renewal logic
 * @param refreshToken The refresh token to validate or renew
 * @returns Result object with token status and renewal information
 */
export async function handleTokenRenewal(
    refreshToken: string,
): Promise<{
    success: boolean;
    entity?: {
        id: string;
        type: AuthEntityType;
        parameters: Record<string, unknown>;
    };
    tokenStatus: 'valid' | 'expired' | 'revoked' | 'invalid';
    newTokens?: {
        accessToken: string;
        refreshToken?: string | null;
    };
}> {
    const tokenRepository = getLibraries().getAuthTokenRepository();

    const storedToken = await tokenRepository.findRefreshToken(refreshToken);

    if (!storedToken) {
        return {
            success: false,
            tokenStatus: 'invalid'
        };
    }

    const isRevoked = storedToken.isRevoked;
    if (isRevoked) {
        return {
            success: false,
            tokenStatus: 'revoked'
        };
    }

    const isExpired = storedToken.isExpired();

    const entityData = {
        id: storedToken.entityId,
        type: storedToken.entityType,
        parameters: storedToken.metadata || {}
    };

    if (isExpired) {
        const newTokens = await signTokenPair({
            id: storedToken.entityId,
            type: storedToken.entityType,
            parameters: storedToken.metadata || {}
        });

        await tokenRepository.revokeRefreshToken(refreshToken);

        return {
            success: true,
            entity: entityData,
            tokenStatus: 'expired',
            newTokens: {
                accessToken: newTokens.accessToken,
                refreshToken: newTokens.refreshToken
            }
        };
    }

    const newAccessToken = await signAccessToken({
        id: storedToken.entityId,
        type: storedToken.entityType,
        parameters: storedToken.metadata || {}
    });

    return {
        success: true,
        entity: entityData,
        tokenStatus: 'valid',
        newTokens: {
            accessToken: newAccessToken,
            refreshToken: null
        }
    };
}

export const RefreshTokenModel = createGlobalModel(RefreshToken);

