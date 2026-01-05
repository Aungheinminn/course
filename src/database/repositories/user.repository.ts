import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from 'src/database/schemas';

@Injectable()
export class UserRepository {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async create(user: any): Promise<any> {
    return await this.userModel.create(user);
  }

  async findOne(email: string): Promise<any> {
    return await this.userModel.findOne({ email });
  }

  async findById(id: string): Promise<any> {
    return await this.userModel.findById(id);
  }

  async findAll(): Promise<any> {
    return await this.userModel.find();
  }

  async update(id: string, user: any): Promise<any> {
    return await this.userModel.findByIdAndUpdate(id, user, { new: true });
  }

  async delete(id: string): Promise<any> {
    return await this.userModel.findByIdAndDelete(id);
  }
}
