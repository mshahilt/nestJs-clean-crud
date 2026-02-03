import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { User as UserEntity } from "src/domain/entities/user/user.entity";
import { UserProps } from "src/domain/entities/user/user.props";
import { UserRepository } from "src/domain/repositories/user.repository";
import { User as UserDocument } from "src/users/users.schema";
import { UserMapper } from "./user.mapper";
@Injectable()
export class MangoUserRepository implements UserRepository {
  constructor(
    @InjectModel(UserDocument.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async create(user: UserEntity): Promise<UserEntity> {
    const created = await this.userModel.create(UserMapper.toPersistence(user));
    return UserMapper.toDomain(created);
  }

  async findAll(): Promise<UserEntity[]> {
    const docs = await this.userModel.find().exec();
    return docs.map((doc) => UserMapper.toDomain(doc));
  }

  async findById(id: string): Promise<UserEntity | null> {
    const doc = await this.userModel.findById(id).exec();
    return doc ? UserMapper.toDomain(doc) : null;
  }

  async update(
    id: string,
    user: Partial<UserProps>,
  ): Promise<UserEntity | null> {
    const doc = await this.userModel
      .findByIdAndUpdate(id, user, { new: true })
      .exec();
    return doc ? UserMapper.toDomain(doc) : null;
  }

  async delete(id: string): Promise<void> {
    await this.userModel.findByIdAndDelete(id).exec();
  }
}
