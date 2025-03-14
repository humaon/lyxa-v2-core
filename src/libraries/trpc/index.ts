import { initTRPC } from '@trpc/server';
import { LyxaContext } from './context';

export const t = initTRPC.context<LyxaContext>().create();

export const publicProcedure = t.procedure;
export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
