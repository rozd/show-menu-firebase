import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {LocalizedString} from "../../../shared/vo/localized-string.vo";
import {DomainEventType} from "../../../../core/events/domain-event-type";
import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {Permission} from "./permission.entity";

export type RoleType = "owner" | "admin" | "manager" | "staff";

export class RoleId extends EntityId {
  constructor(type: RoleType) {
    super(type);
  }

  get isOwner(): boolean {
    return this.value === "owner";
  }

  get isAdmin(): boolean {
    return this.value === "admin";
  }

  get isManager(): boolean {
    return this.value === "manager";
  }

  get isStaff(): boolean {
    return this.value === "staff";
  }
}

export class Role extends AggregateRoot<RoleProps, DomainEventType> {
  get name(): LocalizedString {
    return this._props.name;
  }

  get permissions(): Permission[] {
    return this._props.permissions;
  }

  public validate(): void {
    if (this.permissions.length === 0) {
      throw new Error("Role must have at least one permission");
    }
  }
}

export interface RoleProps {
  name: LocalizedString;
  permissions: Permission[];
}
