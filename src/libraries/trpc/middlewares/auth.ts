import {TRPCError} from '@trpc/server';
import {publicProcedure} from "../index";
import {AuthEntityType, verifyToken} from "../../auth";

/**
 * A factory that creates an authenticated procedure, optionally restricting
 * the entity to a list of specific types (e.g. AuthEntityType.USER).
 */
export function createAuthenticatedProcedure(entityTypes: AuthEntityType[]) {
    return publicProcedure.use(async ({ ctx, next }) => {
        const authHeader = ctx.req.headers["authorization"];

        if (!authHeader) {
            throw new TRPCError({ code: "UNAUTHORIZED", message: "No header" });
        }

        const token = authHeader.replace(/^Bearer\s+/, '');

        if (!token) {
            throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Missing token' });
        }

        const jwtToken = await verifyToken(entityTypes, token);

        if(!jwtToken) {
            throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Could not decode token based on given types' });
        }

        ctx.entity = jwtToken;

        return next({ ctx });
    });
}
