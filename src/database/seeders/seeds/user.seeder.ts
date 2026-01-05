import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { User } from "../../schemas";
import { Model } from "mongoose";
import { Seeder, DataFactory } from "nestjs-seeder";

@Injectable()
export class UserSeeder implements Seeder {
  constructor (@InjectModel(User.name) private userModel: Model<User>) {}
  
    async seed(): Promise<any> {
    const users = DataFactory.createForClass(User).generate(10);

    return this.userModel.insertMany(users);
  }

  async drop(): Promise<any> {
    return this.userModel.deleteMany({});
  }
}