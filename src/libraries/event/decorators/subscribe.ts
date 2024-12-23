import {SubscriptionRegistry} from "../registry/SubscriptionRegistry";

export function Subscribe(eventId: string) {
    return function (
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor
    ) {
        SubscriptionRegistry.register(eventId, target.constructor, propertyKey);
    };
}
