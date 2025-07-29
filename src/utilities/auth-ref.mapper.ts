import { AuthEntityType } from '../libraries/auth';
import { UserRef } from './enum';

export const AuthEntityToUserRefMap: Record<AuthEntityType, UserRef> = {
	[AuthEntityType.USER]: UserRef.USER,
	[AuthEntityType.SELLER]: UserRef.SHOP,
	[AuthEntityType.DELIVERY_BOY]: UserRef.RIDER,
	[AuthEntityType.CRM]: UserRef.ADMIN,
	[AuthEntityType.VENDOR]: UserRef.VENDOR,
	[AuthEntityType.PROFESSIONAL]: UserRef.PROFESSIONAL
};
