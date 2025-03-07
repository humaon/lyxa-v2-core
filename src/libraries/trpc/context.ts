import { CreateHTTPContextOptions } from "@trpc/server/dist/adapters/standalone";
import { AuthEntityType } from "../auth";
import jwt from "jsonwebtoken";
import { TokenType } from "../auth";

export interface EntityContext extends jwt.JwtPayload {
    id: string,
    type: AuthEntityType,
    parameters: Record<string, unknown>
}

export interface LyxaContextParams {
    entity?: EntityContext,
    requestId?: string,
    tokenType?: TokenType,
    usedRefreshToken?: boolean,
    tokenRenewed?: boolean
}

export const createLyxaContext = async (opts: CreateHTTPContextOptions): Promise<CreateHTTPContextOptions & LyxaContextParams> => {
    return {
        ...opts,
        entity: undefined,
        requestId: undefined,
        tokenType: undefined,
        usedRefreshToken: false,
        tokenRenewed: false
    };
}

export type LyxaContext = Awaited<ReturnType<typeof createLyxaContext>>;
