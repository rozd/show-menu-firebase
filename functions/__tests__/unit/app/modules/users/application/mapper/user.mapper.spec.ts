import {Timestamp} from "firebase-admin/firestore";
import {
  UserMapper
} from "../../../../../../../src/app/modules/users/appllication/mapper/user.mapper";
import {
  User,
  UserId
} from "../../../../../../../src/app/modules/users/domain/entity/user.entity";
import {
  UserModel
} from "../../../../../../../src/app/modules/users/infrastructure/model/user.model";
import {
  UserRole
} from "../../../../../../../src/app/modules/users/domain/entity/user-role.entity";

describe("UserMapper", () => {
  const userMapper = new UserMapper();

  it("should map User entity to UserModel", () => {
    const user = new User({
      id: new UserId("user-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        profile: {
          avatarURL: "https://example.com/avatar.png"
        },
        email: "user@example.com",
        roles: [
          UserRole.createAccountOwner(new UserId("account-id"))
        ]
      }
    });

    const userModel = userMapper.toPersistence(user);

    expect(userModel).toEqual({
      id: "user-id",
      email: "user@example.com",
      avatarURL: "https://example.com/avatar.png",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
    });
  });

  it("should map UserModel to User entity", () => {
    const userModel: UserModel = {
      id: "user-id",
      email: "user@example.com",
      avatarURL: "https://example.com/avatar.png",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
    };

    expect(() => userMapper.toDomain(userModel)).toThrow("User must have at least one account");
  });

  it("should handle null avatarURL when mapping User entity to UserModel", () => {
    const user = new User({
      id: new UserId("user-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        profile: {
          avatarURL: null
        },
        email: "user@example.com",
        roles: [
          UserRole.createAccountOwner(new UserId("account-id"))
        ]
      }
    });

    const userModel = userMapper.toPersistence(user);

    expect(userModel.avatarURL).toBeNull();
  });

  it("should handle null avatarURL when mapping UserModel to User entity", () => {
    const userModel: UserModel = {
      id: "user-id",
      email: "user@example.com",
      avatarURL: null,
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
    };

    expect(() => userMapper.toDomain(userModel)).toThrow("User must have at least one account");
  });
});
