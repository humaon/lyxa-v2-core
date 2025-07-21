import { initTRPC } from '@trpc/server';
import { ZodError } from 'zod';
import { LyxaContext } from './context';

export const t = initTRPC.context<LyxaContext>().create({
	errorFormatter({ shape, error }) {
		let zodErrors = null;

		if (error.code === 'BAD_REQUEST' && error.cause instanceof ZodError) {
			const flattened = error.cause.flatten();
			zodErrors = flattened.fieldErrors;
		}

		console.log('Error:', error, shape, 'error log', zodErrors);

		return {
			...shape,
			message:
				zodErrors && typeof zodErrors === 'object'
					? Object.values(zodErrors)[0]?.[0] || shape.message
					: shape.message,
			data: {
				...shape.data,

				stack: undefined,
				path: undefined,
			},
			// Prevent stack trace from being returned in the response
			stack: undefined,
		};
	},
});

export const publicProcedure = t.procedure;
export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;

export type { inferRouterInputs, inferRouterOutputs } from '@trpc/server';
export type { AnyTRPCRouter } from '@trpc/server';
export { createHTTPHandler } from '@trpc/server/adapters/standalone';
export { observable } from '@trpc/server/observable';
export { TRPCError } from '@trpc/server';

export type LyxaRouter = ReturnType<typeof createTRPCRouter>;