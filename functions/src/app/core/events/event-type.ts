export type DomainEventType =
  "user.signup" | "user.delete" | "account.user.added" | "account.user.removed";

export type InfrastructureEventType = "user.created" | "user.deleted";

export type EventType = DomainEventType | InfrastructureEventType;
