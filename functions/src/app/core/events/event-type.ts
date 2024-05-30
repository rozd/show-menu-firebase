export type DomainEventType = "user.signup" | "user.delete";

export type InfrastructureEventType = "user.created" | "user.deleted";

export type EventType = DomainEventType | InfrastructureEventType;
