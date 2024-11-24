import {Mapper} from "../../../../../lib/ddd/mapper/mapper.interface";
import {Account, AccountId} from "../../domain/entity/account.entity";
import {AccountModel} from "../../infrastructure/model/account.model";
import {Timestamp} from "firebase-admin/firestore";
import {UserId} from "../../../users/domain/entity/user.entity";

export class AccountMapper implements Mapper<Account, AccountModel> {

  toPersistence(entity: Account): AccountModel {
    return {
      id: entity.id.value,
      createdAt: Timestamp.fromDate(entity.createdAt),
      updatedAt: Timestamp.fromDate(entity.updatedAt),
      name: entity.name,
      creator: entity.creator.value
    };
  }

  toDomain(model: AccountModel): Account {
    return new Account({
      id: new AccountId(model.id),
      props: {
        name: model.name,
        creator: new UserId(model.creator),
      },
      createdAt: model.createdAt.toDate(),
      updatedAt: model.updatedAt.toDate(),
    });
  }

  toResponse(entity: Account): any {
    return {};
  }

}
