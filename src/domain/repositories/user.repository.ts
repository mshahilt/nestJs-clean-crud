import { User } from "src/domain/entities/user/user.entity";
import { UserProps } from "src/domain/entities/user/user.props";

export interface UserRepository {
  create(user: User): Promise<User>;
  findAll(): Promise<User[]>;
  findById(id: string): Promise<User | null>;
  update(id: string, user: Partial<UserProps>): Promise<User | null>;
  delete(id: string): Promise<void>;
}
