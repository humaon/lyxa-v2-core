import { CreateHTTPContextOptions } from '@trpc/server/adapters/standalone';
import type { NodeHTTPCreateContextFnOptions } from '@trpc/server/adapters/node-http';
import type { CreateWSSContextFnOptions } from '@trpc/server/adapters/ws';
import { AuthEntityType } from '../auth';
import jwt from 'jsonwebtoken';
import { TokenType } from '../auth';
import type { IncomingMessage, ServerResponse } from 'http';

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

export interface LyxaHTTPContext extends LyxaContextParams {
	req: IncomingMessage;
	res: ServerResponse;
}

export interface LyxaWSContext extends LyxaContextParams {
	req: any;
	res: any;
}

export const createLyxaContext = async (
	opts: CreateHTTPContextOptions | NodeHTTPCreateContextFnOptions<IncomingMessage, ServerResponse>
): Promise<LyxaHTTPContext> => {
	return {
		entity: undefined,
		requestId: undefined,
		tokenType: undefined,
		usedRefreshToken: false,
		tokenRenewed: false,
		req: opts.req,
		res: opts.res,
	};
};

export const createLyxaWsContext = async (
	opts: CreateWSSContextFnOptions
): Promise<LyxaWSContext> => {
	return {
		entity: undefined,
		requestId: undefined,
		tokenType: undefined,
		usedRefreshToken: false,
		tokenRenewed: false,
		req: opts.req,
		res: opts.res,
	};
};
export type LyxaContext = Awaited<ReturnType<typeof createLyxaContext>>;