import { User as UserEntity } from "src/domain/entities/user/user.entity";
import { UserProps } from "src/domain/entities/user/user.props";
import { User as UserDocument } from "src/users/users.schema";

export class UserMapper {
  static toDomain(doc: UserDocument): UserEntity {
    return UserEntity.create({
      _id: doc._id?.toString(),
      name: doc.name,
      email: doc.email,
      age: doc.age,
      jobId: doc.jobId?.toString(),
    });
  }

  static toPersistence(user: UserEntity): UserProps {
    return {
      _id: user.id,
      name: user.name,
      email: user.email,
      age: user.age,
      jobId: user.jobId,
    };
  }
}
