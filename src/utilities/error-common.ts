import { TRPCError } from '@trpc/server';

export const badRequestError = (message: string): never => {
	throw new TRPCError({
		code: 'BAD_REQUEST',
		message,
	});
};

export const notFoundError = (message: string): never => {
	throw new TRPCError({
		code: 'NOT_FOUND',
		message,
	});
};

export const conflictError = (message: string): never => {
	throw new TRPCError({
		code: 'CONFLICT',
		message,
	});
};

export const forbiddenError = (message: string): never => {
	throw new TRPCError({
		code: 'FORBIDDEN',
		message,
	});
};

export const internalServerError = (message: string): never => {
	throw new TRPCError({
		code: 'INTERNAL_SERVER_ERROR',
		message,
	});
};

export const unauthorizedError = (message: string): never => {
	throw new TRPCError({
		code: 'UNAUTHORIZED',
		message,
	});
};

export const notImplementedError = (message: string): never => {
	throw new TRPCError({
		code: 'NOT_IMPLEMENTED',
		message,
	});
};

export const unprocessableContentError = (message: string): never => {
	throw new TRPCError({
		code: 'UNPROCESSABLE_CONTENT',
		message,
	});
};
