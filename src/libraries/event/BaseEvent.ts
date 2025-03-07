export abstract class BaseEvent<TPayload extends Record<string, unknown>> {
    private readonly _eventId: string;
    private readonly _payload: TPayload;
    
    protected constructor(eventId: string, payload: TPayload) {
        this._eventId = eventId;
        this._payload = payload;
    }

    get eventId(): string {
        return this._eventId;
    }

    get payload(): TPayload {
        return this._payload;
    }
}
