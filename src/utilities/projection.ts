/**
 * Utility to exclude specific fields from a MongoDB projection/select object.
 *
 * @param select - Existing projection object or undefined.
 * @param fieldsToExclude - Array of field names to exclude.
 * @returns A new projection object with specified fields excluded.
 */
function excludeFieldsFromProjection(
	select: Record<string, any> | null | undefined,
	fieldsToExclude: string[]
): Record<string, 0 | 1> {
	// Case 1: If select object exists, clone and delete excluded fields
	if (select && typeof select === 'object') {
		const newSelect: Record<string, 0 | 1> = { ...select };

		for (const field of fieldsToExclude) {
			delete newSelect[field];
		}

		return newSelect;
	}

	// Case 2: No select provided, create one with excluded fields only
	return fieldsToExclude.reduce<Record<string, 0>>((acc, field) => {
		acc[field] = 0;
		return acc;
	}, {});
}

// For user schema
export function userExcludedFields(select: Record<string, any> | null | undefined): Record<string, 0 | 1> {
	return excludeFieldsFromProjection(select, ['phoneOtpInfo']);
}
