import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Question } from '../schemas/question.schema';
import { Model, Types } from 'mongoose';

@Injectable()
export class QuestionRepository {
  constructor(
    @InjectModel(Question.name) private questionModel: Model<Question>,
  ) {}

  async create(question: any): Promise<any> {
    const questionData = {
      ...question,
      owner: Types.ObjectId.createFromHexString(question.owner),
    };
    const questionRes = await this.questionModel.create(questionData);
    if (!questionRes) {
      throw new Error('Failed to create question');
    }
    return questionRes;
  }

  async findById(id: string): Promise<any> {
    return await this.questionModel.findById(id).populate('owner');
  }

  async findAll(): Promise<any> {
    return await this.questionModel.find().populate('owner');
  }

  async findByOwner(ownerId: string): Promise<any> {
    return await this.questionModel
      .find({
        owner: Types.ObjectId.createFromHexString(ownerId),
      })
      .populate('owner')
      .sort({ createdAt: -1 });
  }

  async findByTags(tags: string[]): Promise<any> {
    return await this.questionModel
      .find({
        tags: { $in: tags },
      })
      .populate('owner')
      .sort({ createdAt: -1 });
  }

  async update(id: string, question: any): Promise<any> {
    return await this.questionModel.findByIdAndUpdate(id, question, {
      new: true,
    });
  }

  async delete(id: string): Promise<any> {
    const question = await this.questionModel.findByIdAndDelete(id);
    if (!question) {
      throw new Error('Question not found');
    }
    return question;
  }
}
