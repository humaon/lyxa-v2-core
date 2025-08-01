import { TRPCError } from '@trpc/server';
import { TRPCErrorEnum } from './enum';

export const badRequestError = (message: string): never => {
	throw new TRPCError({
		code: TRPCErrorEnum.BAD_REQUEST,
		message,
	});
};

export const notFoundError = (message: string): never => {
	throw new TRPCError({
		code: TRPCErrorEnum.NOT_FOUND,
		message,
	});
};

export const conflictError = (message: string): never => {
	throw new TRPCError({
		code: TRPCErrorEnum.CONFLICT,
		message,
	});
};

export const forbiddenError = (message: string): never => {
	throw new TRPCError({
		code: TRPCErrorEnum.FORBIDDEN,
		message,
	});
};

export const internalServerError = (message: string): never => {
	throw new TRPCError({
		code: TRPCErrorEnum.INTERNAL_SERVER_ERROR,
		message,
	});
};

export const unauthorizedError = (message: string): never => {
	throw new TRPCError({
		code: TRPCErrorEnum.UNAUTHORIZED,
		message,
	});
};

export const notImplementedError = (message: string): never => {
	throw new TRPCError({
		code: TRPCErrorEnum.NOT_IMPLEMENTED,
		message,
	});
};

export const unprocessableContentError = (message: string): never => {
	throw new TRPCError({
		code: TRPCErrorEnum.UNPROCESSABLE_CONTENT,
		message,
	});
};

export const tooManyRequestsError = (message: string): never => {
	throw new TRPCError({
		code: TRPCErrorEnum.TOO_MANY_REQUESTS,
		message,
	});
};
