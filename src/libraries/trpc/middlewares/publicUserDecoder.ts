import { TRPCError } from '@trpc/server';
import { publicProcedure } from '../index';
import {
    AuthEntityType,
    verifyAccessToken,
    TokenType,
    handleTokenRenewal,
} from '../../auth';

interface AuthOptions {
    entityTypes: AuthEntityType[];
    allowRefreshToken?: boolean;
    autoRefresh?: boolean;
}

/**
 * A factory that creates an authenticated procedure, optionally allowing
 * refresh tokens and auto-refreshing expired access tokens.
 */
export function publicUserDecoder(options: AuthOptions) {
    const { entityTypes, allowRefreshToken = true, autoRefresh = true } = options;

    return publicProcedure.use(async ({ ctx, next }) => {
        const authHeader = ctx.req.headers['authorization'];
        if (!authHeader) {
            return next({ ctx });
        } else {
            const refreshTokenHeader = ctx.req.headers['x-refresh-token'];

            if (!authHeader) {
                throw new TRPCError({ code: 'UNAUTHORIZED', message: 'No authorization header' });
            }

            const accessToken = authHeader.replace(/^Bearer\s+/, '');
            let refreshToken = '';

            if (refreshTokenHeader) {
                refreshToken =
                    typeof refreshTokenHeader === 'string'
                        ? refreshTokenHeader.replace(/^Bearer\s+/, '')
                        : refreshTokenHeader[0].replace(/^Bearer\s+/, '');
            }

            if (!accessToken) {
                throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Missing access token' });
            }

            let entity = await verifyAccessToken(entityTypes, accessToken);

            if (entity) {
                ctx.entity = entity;
                ctx.tokenType = TokenType.ACCESS;
                ctx.usedRefreshToken = false;
                ctx.tokenRenewed = false;
                return next({ ctx });
            }

            if (!allowRefreshToken || !refreshToken) {
                throw new TRPCError({
                    code: 'UNAUTHORIZED',
                    message: 'Invalid access token',
                });
            }

            const renewalResult = await handleTokenRenewal(refreshToken);

            if (!renewalResult.success) {
                const errorMessage =
                    renewalResult.tokenStatus === 'revoked' ? 'Refresh token has been revoked' : 'Invalid refresh token';

                throw new TRPCError({
                    code: 'UNAUTHORIZED',
                    message: errorMessage,
                });
            }

            if (!entityTypes.includes(renewalResult.entity!.type)) {
                throw new TRPCError({
                    code: 'UNAUTHORIZED',
                    message: 'Unauthorized entity type',
                });
            }

            ctx.entity = renewalResult.entity;
            ctx.tokenType = TokenType.REFRESH;
            ctx.usedRefreshToken = true;

            ctx.tokenRenewed = renewalResult.tokenStatus === 'expired';

            if (autoRefresh && renewalResult.newTokens) {
                if (renewalResult.newTokens.accessToken) {
                    ctx.res.setHeader('X-New-Access-Token', renewalResult.newTokens.accessToken);
                }

                if (renewalResult.newTokens.refreshToken) {
                    ctx.res.setHeader('X-New-Refresh-Token', renewalResult.newTokens.refreshToken);
                }
            }

            return next({ ctx });
        }
    });
}
