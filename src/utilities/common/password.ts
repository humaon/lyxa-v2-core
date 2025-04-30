import { TRPCError } from '@trpc/server';
import bcrypt from 'bcryptjs';

export async function hashPassword(password: string): Promise<string> {
	const salt = await bcrypt.genSalt(10);
	return bcrypt.hash(password, salt);
}

export async function verifyPassword(inputPassword: string, hashedPassword: string) {
	const isPasswordValid = await bcrypt.compare(inputPassword, hashedPassword);
	if (!isPasswordValid) {
		throw new TRPCError({
			code: 'UNAUTHORIZED',
			message: 'Incorrect email or password.',
		});
	}
}
