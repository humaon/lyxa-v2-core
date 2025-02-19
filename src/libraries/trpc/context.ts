import {CreateHTTPContextOptions} from "@trpc/server/dist/adapters/standalone";
import {AuthEntityType} from "../auth";
import jwt from "jsonwebtoken";

export interface EntityContext extends jwt.JwtPayload {
    id: string,
    type: AuthEntityType,
    parameters: Record<string, unknown>
}

export interface LyxaContextParams {
    entity?: EntityContext,
    requestId?: string,
}

export const createLyxaContext = async (opts: CreateHTTPContextOptions): Promise<CreateHTTPContextOptions & LyxaContextParams> => {
    return {
        ...opts,
        entity: undefined,
        requestId: undefined
    };
}

export type LyxaContext = Awaited<ReturnType<typeof createLyxaContext>>;
