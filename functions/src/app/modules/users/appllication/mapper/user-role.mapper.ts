import {Mapper} from "../../../../../lib/ddd/mapper/mapper.interface";
import {UserRole} from "../../domain/entity/user-role.entity";
import {UserRoleModel} from "../../infrastructure/model/user-role.model";
import {Timestamp} from "firebase-admin/firestore";
import {RoleId, RoleType} from "../../../permissions/domain/entity/role.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export class UserRoleMapper implements Mapper<UserRole, UserRoleModel> {
  toPersistence(entity: UserRole): UserRoleModel {
    return {
      id: entity.id.value,
      createdAt: Timestamp.fromDate(entity.createdAt),
      updatedAt: Timestamp.fromDate(entity.updatedAt),
      accountIds: entity.context.accountIds.map(accountId => accountId.value),
    };
  }

  toDomain(model: UserRoleModel): UserRole {
    return new UserRole({
      id: new RoleId(model.id as RoleType),
      props: {
        context: {
          accountIds: model.accountIds.map(accountId => new AccountId(accountId))
        }
      },
      createdAt: model.createdAt.toDate(),
      updatedAt: model.updatedAt.toDate()
    });
  }

  toResponse(entity: UserRole) {
    throw new Error("Method not implemented.");
  }

}
