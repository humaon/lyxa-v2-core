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

		return {
			...shape,
			message:
				zodErrors && typeof zodErrors === 'object'
					? Object.entries(zodErrors)
							.map(([field, messages]) => `${messages?.join(', ')}`)
							.join(', ')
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
