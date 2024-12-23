import { BaseEvent } from "../BaseEvent";

export interface EventParameter {
    name: string;
    type: string;
}

export class EventRegistry {
    // A static registry that maps an event ID to a list of parameters (metadata).
    private static eventsMetadata: Record<string, EventParameter[]> = {};

    public static registerMetadata(
        eventId: string,
        metadata: EventParameter[]
    ): void {
        EventRegistry.eventsMetadata[eventId] = metadata;
    }

    public static getMetadata(eventId: string): EventParameter[] | undefined {
        return EventRegistry.eventsMetadata[eventId];
    }
}

/**
 * Decorator to attach metadata to an event.
 * Example usage:
 *  @EventMetadata("UserCreated", [{name: "userId", type: "string"}])
 *  export class UserCreatedEvent extends BaseEvent<{ userId: string }> {}
 */
export function EventMetadata(
    eventId: string,
    parameters: EventParameter[] = []
) {
    return function <T extends { new (...args: any[]): BaseEvent<any> }>(
        constructor: T
    ) {
        EventRegistry.registerMetadata(eventId, parameters);
    };
}
