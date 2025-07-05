import { TRPCError } from '@trpc/server';
import { createAuthenticatedProcedure } from './auth';
import { AuthEntityType } from '../../auth';

interface RoleProtectedOptions {
	entityTypes: AuthEntityType[];
	allowedRoles: string[];
}

/**
 * Middleware that ensures the user has one of the allowed roles from ctx.entity.parameters.role
 */
export function createRoleProtectedProcedure(options: RoleProtectedOptions) {
	return createAuthenticatedProcedure({ entityTypes: options.entityTypes }).use(async ({ ctx, next }) => {
		if (!ctx.entity) {
			throw new TRPCError({ code: 'UNAUTHORIZED', message: 'User not authenticated' });
		}

		const role = ctx.entity.parameters?.role;
		if (typeof role !== 'string' || !options.allowedRoles.includes(role)) {
			throw new TRPCError({
				code: 'FORBIDDEN',
				message: 'You do not have the required role to access this resource',
			});
		}

		return next({ ctx });
	});
}
