import {Enrich, Mapper} from "../../../../../lib/ddd/mapper/mapper.interface";
import {User, UserId} from "../../domain/entity/user.entity";
import {UserModel} from "../../infrastructure/model/user.model";
import {Timestamp} from "firebase-admin/firestore";

export type UserEnrichment = "roles";

export class UserMapper implements Mapper<User, UserModel, any, UserEnrichment> {

  toPersistence(entity: User): UserModel {
    return {
      id: entity.id.value,
      email: entity.email,
      name: entity.profile.name,
      avatarURL: entity.profile.avatarURL,
      accounts: entity.accounts.map(id => id.value),
      createdAt: Timestamp.fromDate(entity.createdAt),
      updatedAt: Timestamp.fromDate(entity.updatedAt),
    };
  }

  toDomain(model: UserModel, enrich: Enrich<UserEnrichment>): User {
    return new User({
      id: new UserId(model.id),
      createdAt: model.createdAt.toDate(),
      updatedAt: model.updatedAt.toDate(),
      props: {
        profile: {
          name: model.name,
          avatarURL: model.avatarURL
        },
        email: model.email,
        accounts: model.accounts.map(id => new UserId(id))
      }
    });
  }

  toResponse(entity: User) {
    throw new Error("Method not implemented.");
  }

}
