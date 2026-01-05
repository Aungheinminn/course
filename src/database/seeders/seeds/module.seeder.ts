import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Module } from "../../schemas/module.schema";
import { Course } from "../../schemas/course.schema";
import { Model } from "mongoose";
import { Seeder, DataFactory } from "nestjs-seeder";

@Injectable()
export class ModuleSeeder implements Seeder {
  constructor(
    @InjectModel(Module.name) private moduleModel: Model<Module>,
    @InjectModel(Course.name) private courseModel: Model<Course>
  ) {}

  async seed(): Promise<any> {
    // Get all courses
    const courses = await this.courseModel.find().exec();
    
    if (courses.length === 0) {
      throw new Error('No courses found. Please run course seeder first.');
    }

    // Generate 3-5 modules per course
    const allModules: any[] = [];
    for (const course of courses) {
      const moduleCount = Math.floor(Math.random() * 3) + 3; // 3-5 modules
      
      for (let i = 0; i < moduleCount; i++) {
        const modules = DataFactory.createForClass(Module).generate(1, {
          courseId: course._id
        });
        allModules.push(...modules);
      }
    }

    const insertedModules = await this.moduleModel.insertMany(allModules);

    // Update courses with their module IDs
    for (const course of courses) {
      const courseModules = insertedModules.filter(
        (mod: any) => mod.course_id.toString() === course._id.toString()
      );
      await this.courseModel.updateOne(
        { _id: course._id },
        { $set: { modules: courseModules.map((m: any) => m._id) } }
      );
    }

    return insertedModules;
  }

  async drop(): Promise<any> {
    return this.moduleModel.deleteMany({});
  }
}
