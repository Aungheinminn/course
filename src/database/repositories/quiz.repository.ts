import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Quiz } from '../schemas/quiz.schema';
import { Model, Types } from 'mongoose';

@Injectable()
export class QuizRepository {
  constructor(
    @InjectModel(Quiz.name) private quizModel: Model<Quiz>,
  ) {}

  async create(quiz: any): Promise<any> {
    const quizData = {
      ...quiz,
      owner: Types.ObjectId.createFromHexString(quiz.owner),
    };
    const quizRes = await this.quizModel.create(quizData);
    if (!quizRes) {
      throw new Error('Failed to create quiz');
    }
    return quizRes;
  }

  async findById(id: string): Promise<any> {
    return await this.quizModel.findById(id).populate('owner');
  }

  async findAll(): Promise<any> {
    return await this.quizModel.find().populate('owner');
  }

  async findByOwner(ownerId: string): Promise<any> {
    return await this.quizModel
      .find({
        owner: Types.ObjectId.createFromHexString(ownerId),
      })
      .populate('owner')
      .sort({ createdAt: -1 });
  }

  async findByTags(tags: string[]): Promise<any> {
    return await this.quizModel
      .find({
        tags: { $in: tags },
      })
      .populate('owner')
      .sort({ createdAt: -1 });
  }

  async update(id: string, quiz: any): Promise<any> {
    return await this.quizModel.findByIdAndUpdate(id, quiz, {
      new: true,
    });
  }

  async delete(id: string): Promise<any> {
    const quiz = await this.quizModel.findByIdAndDelete(id);
    if (!quiz) {
      throw new Error('Quiz not found');
    }
    return quiz;
  }
}
