import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Course } from "../../schemas/course.schema";
import { User } from "../../schemas/user.schema";
import { Model } from "mongoose";
import { Seeder, DataFactory } from "nestjs-seeder";

@Injectable()
export class CourseSeeder implements Seeder {
  constructor(
    @InjectModel(Course.name) private courseModel: Model<Course>,
    @InjectModel(User.name) private userModel: Model<User>
  ) {}

  async seed(): Promise<any> {
    // Get all users to use as instructors
    const users = await this.userModel.find().exec();
    
    if (users.length === 0) {
      throw new Error('No users found. Please run user seeder first.');
    }

    // Generate courses with random instructor IDs from existing users
    const courses = DataFactory.createForClass(Course).generate(5, {
      instructorId: users[Math.floor(Math.random() * users.length)]._id
    });

    return this.courseModel.insertMany(courses);
  }

  async drop(): Promise<any> {
    return this.courseModel.deleteMany({});
  }
}
