import { Injectable } from '@nestjs/common';
import { Course } from '../schemas/course.schema';
import { Model, Types } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class CourseRepository {
  constructor(@InjectModel(Course.name) private courseModel: Model<Course>) {}

  async create(course: any): Promise<any> {
    const courseData = {
      ...course,
      instructor_id: Types.ObjectId.createFromHexString(course.instructor_id),
    };
    return await this.courseModel.create(courseData);
  }

  async findById(id: string): Promise<any> {
    return await this.courseModel
      .findById(id)
      .populate('instructor_id', '-_id -password -createdAt -updatedAt')
      .populate('modules');
  }

  async findByInstructorId(id: string): Promise<any> {
    return await this.courseModel
      .find({ instructor_id: Types.ObjectId.createFromHexString(id) })
      .populate('instructor_id', '-_id -password -createdAt -updatedAt')
      .populate('modules');
  }

  async findAll(): Promise<any> {
    return await this.courseModel
      .find()
      .populate('instructor_id', '-_id -password -createdAt -updatedAt')
      .populate('modules');
  }

  async update(id: string, course: any): Promise<any> {
    const updateData = { ...course };
    if (course.instructor_id) {
      updateData.instructor_id = Types.ObjectId.createFromHexString(
        course.instructor_id,
      );
    }
    return await this.courseModel.findByIdAndUpdate(id, updateData, {
      new: true,
    });
  }

  async delete(id: string): Promise<any> {
    return await this.courseModel.findByIdAndDelete(id);
  }
}

