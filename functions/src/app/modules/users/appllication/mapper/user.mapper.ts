import {Mapper} from "../../../../../lib/ddd/mapper/mapper.interface";
import {User, UserId} from "../../domain/entity/user.entity";
import {UserModel} from "../../infrastructure/model/user.model";
import {Timestamp} from "firebase-admin/firestore";

export class UserMapper implements Mapper<User, UserModel> {

  toPersistence(entity: User): UserModel {
    return {
      id: entity.id.value,
      email: entity.email,
      avatarURL: entity.profile.avatarURL,
      createdAt: Timestamp.fromDate(entity.createdAt),
      updatedAt: Timestamp.fromDate(entity.updatedAt),
    };
  }

  toDomain(model: UserModel): User {
    return new User({
      id: new UserId(model.id),
      createdAt: model.createdAt.toDate(),
      updatedAt: model.updatedAt.toDate(),
      props: {
        profile: {
          avatarURL: model.avatarURL
        },
        email: model.email,
        roles: []
      }
    });
  }

  toResponse(entity: User) {
    throw new Error("Method not implemented.");
  }

}
