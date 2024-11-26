import {ValueObject} from "../../../../../lib/ddd/vo/value-object.base";
import {RoleType} from "../entity/role.entity";
import {PermissionType} from "./permission-type.enum";

export interface PermissionProps {
  role: RoleType;
  permissions: PermissionType[]
}

export class Permission extends ValueObject<PermissionProps> {

  get role(): string {
    return this.props.role;
  }

  get permissions(): PermissionType[] {
    return this.props.permissions;
  }

  protected validate(props: PermissionProps): void {
    if (!props.role) {
      throw new Error("Role is required");
    }
  }

}
