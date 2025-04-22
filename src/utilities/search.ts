/**
 * Builds a MongoDB/Mongoose search query that searches across multiple fields
 *
 * @param searchKey - The search string to parse (space or comma separated terms)
 * @param fields - Array of field names to search against (default: ['name', 'email', 'phoneNumber'])
 * @returns A MongoDB query object that requires ALL terms to match in ANY of the specified fields
 *
 * @example
 * // Basic usage
 * const query = buildSearchQuery('john doe');
 * // Returns: {
 * //   $and: [
 * //     { $or: [{ name: /john/i }, { email: /john/i }, { phoneNumber: /john/i }] },
 * //     { $or: [{ name: /doe/i }, { email: /doe/i }, { phoneNumber: /doe/i }] }
 * //   ]
 * // }
 *
 * @example
 * // Custom fields
 * const query = buildSearchQuery('example', ['name', 'email']);
 */
export function buildSearchQuery(searchKey: string, fields: string[]): Record<string, any> {
	if (!searchKey?.trim()) return {};

	const searchTerms = searchKey.split(/[ ,]+/).filter(term => term.trim() !== '');

	return {
		$and: searchTerms.map(term => ({
			$or: fields.map(field => ({
				[field]: new RegExp(term, 'i'),
			})),
		})),
	};
}
