/**
	 * Returns changed fields between two objects (shallow comparison).
	 */
	export function getChangedFields<T extends Record<string, any>>(
		oldDoc: T,
		newDoc: T,
		payload?: Partial<T>
	): Record<keyof T, { old: any; new: any }> {
		const changes = {} as Record<keyof T, { old: any; new: any }>;

		const oldObj = typeof oldDoc.toObject === 'function' ? oldDoc.toObject() : oldDoc;
		const newObj = typeof newDoc.toObject === 'function' ? newDoc.toObject() : newDoc;

		const keysToCheck = payload
			? Object.keys(payload)
			: Array.from(new Set([...Object.keys(oldObj), ...Object.keys(newObj)]));

		for (const key of keysToCheck) {
			const oldValue = oldObj[key];
			const newValue = newObj[key];

			if (payload || JSON.stringify(oldValue) !== JSON.stringify(newValue)) {
				changes[key as keyof T] = { old: oldValue, new: newValue };
			}
		}

		return changes;
	}


	/**
	 * Filters changed fields to only those that exist in the payload.
	 */
	export function filterRelevantChanges<T>(
		allChanges: Record<string, { old: any; new: any }>,
		payload: Partial<T>
	): Record<string, { old: any; new: any }> {
		return Object.keys(payload).reduce((acc, key) => {
			if (allChanges[key]) {
				acc[key] = allChanges[key];
			}
			return acc;
		}, {} as Record<string, { old: any; new: any }>);
	}

	/**
	 * Extracts either 'old' or 'new' values from the changes object.
	 */
	export function extractChangedDocument(
		changes: Record<string, { old: any; new: any }>,
		type: 'old' | 'new'
	): Record<string, any> {
		return Object.fromEntries(
			Object.entries(changes).map(([key, value]) => [key, value[type]])
		);
	}
