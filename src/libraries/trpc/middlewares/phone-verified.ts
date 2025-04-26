import { TRPCError } from '@trpc/server';
import { createAuthenticatedProcedure } from './auth'; // Adjust import path!
import { AuthEntityType } from '../../auth';
import { UserModel } from '../../mongo/models';

interface PhoneVerifiedOptions {
	entityTypes: AuthEntityType[];
}

/**
 * A factory that creates a procedure requiring a verified phone number,
 * ensuring the user is authenticated and their phone is verified.
 */
export function createPhoneVerifiedProcedure(options: PhoneVerifiedOptions) {
	return createAuthenticatedProcedure(options).use(async ({ ctx, next }) => {
		if (!ctx.entity) {
			throw new TRPCError({ code: 'UNAUTHORIZED', message: 'User not authenticated' });
		}

		const user = await UserModel.findOne({ _id: ctx.entity.id });
		if (!user) {
			throw new TRPCError({ code: 'UNAUTHORIZED', message: 'User not found' });
		}
		if (!user.isPhoneVerified)
			throw new TRPCError({
				code: 'FORBIDDEN',
				message: 'Please verify your phone number to access this resource',
			});

		return next({ ctx });
	});
}
