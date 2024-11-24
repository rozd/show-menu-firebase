import {
  UserRoleMapper
} from "../../../../../../../src/app/modules/users/appllication/mapper/user-role.mapper";
import {
  UserRole
} from "../../../../../../../src/app/modules/users/domain/entity/user-role.entity";
import {
  RoleId,
  RoleType
} from "../../../../../../../src/app/modules/permissions/domain/entity/role.entity";
import {
  AccountId
} from "../../../../../../../src/app/modules/accounts/domain/entity/account.entity";
import {Timestamp} from "firebase-admin/firestore";
import {
  UserRoleModel
} from "../../../../../../../src/app/modules/users/infrastructure/model/user-role.model";

describe("UserRoleMapper", () => {
  const userRoleMapper = new UserRoleMapper();

  it("should map UserRole entity to UserRoleModel", () => {
    const userRole = new UserRole({
      id: new RoleId(RoleType.admin),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        context: {
          accountIds: [new AccountId("account-id")]
        }
      }
    });

    const userRoleModel = userRoleMapper.toPersistence(userRole);

    expect(userRoleModel).toEqual({
      id: "admin",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      accountIds: ["account-id"]
    });
  });

  it("should map UserRoleModel to UserRole entity", () => {
    const userRoleModel: UserRoleModel = {
      id: "owner",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      accountIds: ["account-id"]
    };

    const userRole = userRoleMapper.toDomain(userRoleModel);

    expect(userRole.id.value).toBe(RoleType.owner);
    expect(userRole.createdAt).toEqual(new Date("2023-01-01T00:00:00.000Z"));
    expect(userRole.updatedAt).toEqual(new Date("2023-01-02T00:00:00.000Z"));
    expect(userRole.context.accountIds[0].value).toBe("account-id");
  });

  it("should handle empty accountIds when mapping UserRole entity to UserRoleModel", () => {

    expect(() => {
      new UserRole({
        id: new RoleId(RoleType.staff),
        createdAt: new Date("2023-01-01T00:00:00.000Z"),
        updatedAt: new Date("2023-01-02T00:00:00.000Z"),
        props: {
          context: {
            accountIds: []
          }
        }
      });
    }).toThrowError("UserRole must have at least one account id");
  });

  it("should handle empty accountIds when mapping UserRoleModel to UserRole entity", () => {
    const userRoleModel: UserRoleModel = {
      id: RoleType.manager,
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      accountIds: []
    };

    expect(() => {
      userRoleMapper.toDomain(userRoleModel);
    }).toThrowError("UserRole must have at least one account id");
  });
});
