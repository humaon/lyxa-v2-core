import { Service } from 'typedi';
import { IMapService, ICoordinate, IDistanceInfo, IWaypointDistanceInfo } from './interfaces/IMapService';

@Service()
export class MapService {
	constructor(private service: IMapService) {}

	/**
	 * Calculates the distance between two coordinates in kilometers
	 * using the Haversine formula
	 *
	 * @param coord1 - First coordinate [latitude, longitude]
	 * @param coord2 - Second coordinate [latitude, longitude]
	 * @returns Distance in kilometers
	 */
	public calculateDistanceBetweenCoordinates(coord1: [number, number], coord2: [number, number]): number {
		const [lat1, lon1] = coord1;
		const [lat2, lon2] = coord2;

		// Earth radius in kilometers
		const R = 6371;

		// Convert degrees to radians
		const dLat = ((lat2 - lat1) * Math.PI) / 180;
		const dLon = ((lon2 - lon1) * Math.PI) / 180;

		const a =
			Math.sin(dLat / 2) * Math.sin(dLat / 2) +
			Math.cos((lat1 * Math.PI) / 180) *
				Math.cos((lat2 * Math.PI) / 180) *
				Math.sin(dLon / 2) *
				Math.sin(dLon / 2);

		const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

		return R * c;
	}

	/**
	 * Get the distance and driving duration between two locations
	 *
	 * @param origin - Origin coordinate
	 * @param destination - Destination coordinate
	 * @returns Distance and duration
	 */
	async getDistanceInfo(origin: ICoordinate, destination: ICoordinate): Promise<IDistanceInfo> {
		return await this.service.getDistanceInfo(origin, destination);
	}

	/**
	 * Get the distance and driving duration between two locations
	 *
	 * @param origin - Origin coordinate
	 * @param destination - Destination coordinate
	 * @param waypoints - Coordinates of intermediary waypoints
	 * @returns Distance, duration, and polyline of each leg and the whole journey
	 */
	async getWaypointsDistanceInfo(
		origin: ICoordinate,
		destination: ICoordinate,
		waypoints: Array<ICoordinate>
	): Promise<IWaypointDistanceInfo> {
		return await this.service.getWaypointsDistanceInfo(origin, destination, waypoints);
	}
}
