

interface SubscriptionMetadata {
    eventId: string;
    targetConstructor: Function;
    methodName: string;
}

export class SubscriptionRegistry {
    private static subscriptions: SubscriptionMetadata[] = [];

    /**
     * Called by the decorator to record which class method
     * is subscribed to which eventId.
     */
    public static register(
        eventId: string,
        targetConstructor: Function,
        methodName: string
    ) {
        this.subscriptions.push({
            eventId,
            targetConstructor,
            methodName,
        });
    }

    /**
     * Called at bootstrap to retrieve all known subscriptions
     * so we can actually wire them up.
     */
    public static getAllSubscriptions(): SubscriptionMetadata[] {
        return [...this.subscriptions];
    }
}
