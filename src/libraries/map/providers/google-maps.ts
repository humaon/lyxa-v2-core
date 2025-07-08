import axios from 'axios';
import {
	IMapService,
	ICoordinate,
	IDistance,
	IDuration,
	ILeg,
	IDistanceInfo,
	IWaypointDistanceInfo,
} from '../interfaces/IMapService';
import * as polyline from '@mapbox/polyline';
import { TRPCError } from '@trpc/server';

export class GoogleMapsService implements IMapService {
	private _apiKey: string | undefined;

	constructor(apiKey: string) {
		this._apiKey = apiKey;
	}

	public async getDistanceInfo(origin: ICoordinate, destination: ICoordinate): Promise<IDistanceInfo> {
		try {
			const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${origin.latitude}, ${origin.longitude}&destination=${destination.latitude}, ${destination.longitude}&key=${this._apiKey}&mode=DRIVING`;

			const { data } = await axios.get(url);

			const legs = data.routes[0].legs[0];

			const distance = legs.distance;
			const duration = legs.duration;

			return { distance, duration };
		} catch (error) {
			console.error(`Error in getDistanceInfo: ${error}`);
			throw new TRPCError({
				code: 'INTERNAL_SERVER_ERROR',
				message: 'Failed to fetch distance information from Google Maps API.',
			});
		}
	}

	public async getWaypointsDistanceInfo(
		origin: ICoordinate,
		destination: ICoordinate,
		waypoints: Array<ICoordinate>
	): Promise<IWaypointDistanceInfo> {
		try {
			const waypointsStr = waypoints.map(point => `${point.latitude},${point.longitude}`).join('|');

			const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${origin.latitude},${origin.longitude}&destination=${destination.latitude},${destination.longitude}&waypoints=${waypointsStr}&key=${this._apiKey}&mode=DRIVING`;

			const { data } = await axios.get(url);

			const routes = data.routes[0];

			const overviewPolyline = polyline.decode(routes.overview_polyline.points);

			const legs = routes.legs.map((leg: { steps: any[]; distance: any; duration: any }) => {
				const overviewPolyline = leg?.steps?.flatMap(step => polyline.decode(step?.polyline?.points));

				return {
					distance: leg.distance,
					duration: leg.duration,
					overviewPolyline,
				};
			});

			const totalDistance = legs.reduce(
				(acc: any, curr: { distance: { value: any } }) => acc + curr.distance.value,
				0
			);
			const distance = {
				text: `${(totalDistance / 1000).toFixed(2)} km`,
				value: totalDistance,
			};

			const totalDuration = legs.reduce(
				(acc: any, curr: { duration: { value: any } }) => acc + curr.duration.value,
				0
			);
			const duration = {
				text: `${Math.round(totalDuration / 60)} mins`,
				value: totalDuration,
			};

			return { distance, duration, legs, overviewPolyline };
		} catch (error) {
			console.error(`Error in getWaypointsDistanceInfo: ${error}`);
			throw new TRPCError({
				code: 'INTERNAL_SERVER_ERROR',
				message: 'Failed to fetch waypoint distance information from Google Maps API.',
			});
		}
	}
}
