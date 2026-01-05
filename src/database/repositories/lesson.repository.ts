import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Lesson } from "../schemas/lesson.schema";
import { Model, Types } from "mongoose";
import { Module } from "../schemas/module.schema";

@Injectable()
export class LessonRepository {
    constructor(
        @InjectModel(Lesson.name) private lessonModel: Model<Lesson>,
        @InjectModel(Module.name) private moduleModel: Model<Module>
    ) {}

    async create(lesson: any): Promise<any> {
        const lessonData = {
            ...lesson,
            module_id: Types.ObjectId.createFromHexString(lesson.module_id),
            course_id: Types.ObjectId.createFromHexString(lesson.course_id)
        }
        const lessonRes = await this.lessonModel.create(lessonData);
        if (!lessonRes) {
            throw new Error('Failed to create lesson');
        }
        await this.moduleModel.findByIdAndUpdate(
            lessonData.module_id,
            { $addToSet: { lessons: lessonRes._id } },
            { new: true }
        );
        return lessonRes;
    }

    async findById(id: string): Promise<any> {
        return await this.lessonModel.findById(id).populate('module_id').populate('course_id');
    }

    async findAll(): Promise<any> {
        return await this.lessonModel.find().populate('module_id').populate('course_id');
    }

    async findByModuleId(moduleId: string): Promise<any> {
        return await this.lessonModel.find({ module_id: Types.ObjectId.createFromHexString(moduleId) }).sort({ createdAt: 1 });
    }

    async findByCourseId(courseId: string): Promise<any> {
        return await this.lessonModel.find({ course_id: Types.ObjectId.createFromHexString(courseId) }).sort({ createdAt: 1 });
    }

    async update(id: string, lesson: any): Promise<any> {
        return await this.lessonModel.findByIdAndUpdate(id, lesson, { new: true });
    }

    async delete(id: string): Promise<any> {
        const lesson = await this.lessonModel.findByIdAndDelete(id);
        if (!lesson) {
            throw new Error('Lesson not found');
        }
        await this.moduleModel.findByIdAndUpdate(
            lesson.module_id,
            { $pull: { lessons: lesson._id } },
            { new: true }
        );
        return lesson;
    }
}
