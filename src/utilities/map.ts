import { CourierOrderStatus, RegularOrderStatus } from "./enum";

// Order mapping with numeric values for easy comparison
export const REGULAR_ORDER_STATUS_MAP: Record<RegularOrderStatus, number> = {
	[RegularOrderStatus.SCHEDULED]: 1,
	[RegularOrderStatus.PLACED]: 2,
	[RegularOrderStatus.ACCEPTED_BY_RIDER]: 3,
	[RegularOrderStatus.PREPARING]: 4,
	[RegularOrderStatus.READY_FOR_PICKUP]: 5,
	[RegularOrderStatus.ON_THE_WAY]: 6,
	[RegularOrderStatus.REPLACEMENT_DROP_AND_PICKUP]: 7,
	[RegularOrderStatus.DELIVERED]: 8,
	[RegularOrderStatus.CANCELLED]: 99, 
};
export const COURIER_ORDER_STATUS_MAP: Record<CourierOrderStatus, number> = {
	[CourierOrderStatus.SCHEDULED]: 1,
	[CourierOrderStatus.PLACED]: 2,
	[CourierOrderStatus.ACCEPTED_BY_RIDER]: 3,
	[CourierOrderStatus.ON_THE_WAY]: 4,
	[CourierOrderStatus.DELIVERED]: 5,
	[CourierOrderStatus.CANCELLED]: 99, 
};