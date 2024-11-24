import {Timestamp} from "firebase-admin/firestore";
import {
  AccountMapper
} from "../../../../../../../src/app/modules/accounts/application/mapper/account.mapper";
import {
  Account,
  AccountId
} from "../../../../../../../src/app/modules/accounts/domain/entity/account.entity";
import {
  AccountModel
} from "../../../../../../../src/app/modules/accounts/infrastructure/model/account.model";
import {
  UserId
} from "../../../../../../../src/app/modules/users/domain/entity/user.entity";

describe("AccountMapper", () => {
  const accountMapper = new AccountMapper();

  it("should map Account entity to AccountModel", () => {
    const account = new Account({
      id: new AccountId("account-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        userIds: [new UserId("user-id-1"), new UserId("user-id-2")],
      },
    });

    const accountModel = accountMapper.toPersistence(account);

    expect(accountModel).toEqual({
      id: "account-id",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      accountId: "account-id",
      userIds: ["user-id-1", "user-id-2"],
    });
  });

  it("should map AccountModel to Account entity", () => {
    const accountModel: AccountModel = {
      id: "account-id",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      accountId: "account-id",
      userIds: ["user-id-1", "user-id-2"],
    };

    const account = accountMapper.toDomain(accountModel);

    expect(account.id.value).toBe("account-id");
    expect(account.createdAt).toEqual(new Date("2023-01-01T00:00:00.000Z"));
    expect(account.updatedAt).toEqual(new Date("2023-01-02T00:00:00.000Z"));
    expect(account.props.userIds[0].value).toBe("user-id-1");
    expect(account.props.userIds[1].value).toBe("user-id-2");
  });

  it("should handle empty userIds array when mapping AccountModel to Account entity", () => {
    const accountModel: AccountModel = {
      id: "account-id",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      accountId: "account-id",
      userIds: [],
    };

    expect(() => accountMapper.toDomain(accountModel)).toThrow("Account must have at least one user");
  });

  it("should handle empty userIds array when mapping Account entity to AccountModel", () => {

    expect(() => new Account({
      id: new AccountId("account-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        userIds: [],
      },
    })).toThrow("Account must have at least one user");
  });
});
