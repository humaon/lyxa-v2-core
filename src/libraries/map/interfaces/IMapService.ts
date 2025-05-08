export interface ICoordinate {
	longitude: number;
	latitude: number;
}

export interface IDistance {
	value: number;
	text: string;
}

export interface IDuration {
	value: number;
	text: string;
}

export interface ILeg {
	distance: IDistance;
	duration: IDuration;
	overviewPolyline: Array<[number, number]>;
}

export interface IDistanceInfo {
	distance: IDistance;
	duration: IDuration;
}

export interface IWaypointDistanceInfo {
	distance: IDistance;
	duration: IDuration;
	legs: Array<ILeg>;
	overviewPolyline: Array<[number, number]>;
}

export interface IMapService {

	getDistanceInfo(origin: ICoordinate, destination: ICoordinate): Promise<IDistanceInfo>;

	getWaypointsDistanceInfo(
		origin: ICoordinate,
		destination: ICoordinate,
		waypoints: Array<ICoordinate>
	): Promise<IWaypointDistanceInfo>;
}
