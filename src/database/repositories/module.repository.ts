import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { Course, Module } from "../schemas";

@Injectable()
export class ModuleRepository {
    constructor( 
        @InjectModel(Module.name) private moduleModel: Model<Module>,
        @InjectModel(Course.name) private courseModel: Model<Course>
    ) {}

    async create(module: any): Promise<any> {
        const moduleData = {
            ...module,
            course_id: Types.ObjectId.createFromHexString(module.course_id)
        }
        const moduleRes = await this.moduleModel.create(moduleData)

        if (!moduleRes) {
            throw new Error('Failed to create module');
        }
        await this.courseModel.findByIdAndUpdate(moduleData.course_id, { $push: { modules: moduleRes._id } }, { new: true });
        return moduleRes;
    }

    async findById(id: string): Promise<any> {
        return await this.moduleModel.findById(id).populate('course_id').populate('lessons');
    }

    async findAll(): Promise<any> {
        return await this.moduleModel.find().populate('course_id').populate('lessons');
    }

    async findByCourseId(courseId: string): Promise<any> {
        return await this.moduleModel.find({ course_id: Types.ObjectId.createFromHexString(courseId) }).sort({ createdAt: 1 }).populate('course_id').populate('lessons');
    }

    async update(id: string, module: any): Promise<any> {
        return await this.moduleModel.findByIdAndUpdate(id, module, { new: true });
    }

    async delete(id: string): Promise<any> {
        const module = await this.moduleModel.findByIdAndDelete(id);
        if (!module) {
            throw new Error('Module not found');
        }

        await this.courseModel.findByIdAndUpdate(module.course_id, { $pull: { modules: module._id } }, { new: true });
        return module;
    }
}