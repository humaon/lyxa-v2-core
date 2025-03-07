import {BaseEvent} from "../BaseEvent";
import {EventMetadata} from "../decorators/metadata";
import {publishEvent} from "../index";
import {Subscribe} from "../decorators/subscribe";

export type OrderCreationEventParams = {
    user: string;
    shop: string;
}

@EventMetadata("order.creation", [{name: "user", type: "string"}, {name: "shop", type: "string"}])
export class OrderCreationEvent extends BaseEvent<OrderCreationEventParams> {
    constructor(parameters: OrderCreationEventParams) {
        super("order.creation", parameters);
    }
}

publishEvent(new OrderCreationEvent({
    user: "",
    shop: ""
}))

export class OrderListenEvent {
    @Subscribe("order.creation")
    public doSomethingWithOrderCreation(parameters: Record<string, unknown>) {
        parameters[""]
    }
}
