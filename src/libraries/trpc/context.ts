import { CreateHTTPContextOptions } from '@trpc/server/dist/adapters/standalone';
import type { CreateWSSContextFnOptions } from '@trpc/server/adapters/ws';
import { AuthEntityType } from '../auth';
import jwt from 'jsonwebtoken';
import { TokenType } from '../auth';
import { request } from 'http';

export interface EntityContext extends jwt.JwtPayload {
	id: string;
	type: AuthEntityType;
	parameters: Record<string, unknown>;
}

export interface LyxaContextParams {
	entity?: EntityContext;
	requestId?: string;
	tokenType?: TokenType;
	usedRefreshToken?: boolean;
	tokenRenewed?: boolean;
}

export const createLyxaContext = async (
	opts: CreateHTTPContextOptions
): Promise<CreateHTTPContextOptions & LyxaContextParams> => {
	return {
		...opts,
		entity: undefined,
		requestId: undefined,
		tokenType: undefined,
		usedRefreshToken: false,
		tokenRenewed: false,
	};
};

export const createLyxaWsContext = async (opts: CreateWSSContextFnOptions) => {
	return {
		...opts,
		entity: undefined,
		requestId: undefined,
		tokenType: undefined,
		usedRefreshToken: false,
		tokenRenewed: false,
	};
};

export type LyxaContext = Awaited<ReturnType<typeof createLyxaContext>>;
export type LyxaWSContext = Awaited<ReturnType<typeof createLyxaWsContext>>;
