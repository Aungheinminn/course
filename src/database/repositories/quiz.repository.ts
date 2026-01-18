import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Quiz } from '../schemas/quiz.schema';
import { Model, Types } from 'mongoose';

@Injectable()
export class QuizRepository {
  constructor(@InjectModel(Quiz.name) private quizModel: Model<Quiz>) {}

  async create(quiz: any): Promise<any> {
    const quizData = {
      ...quiz,
      owner: Types.ObjectId.createFromHexString(quiz.owner),
      questions: quiz.questions || [],
    };
    const quizRes = await this.quizModel.create(quizData);
    if (!quizRes) {
      throw new Error('Failed to create quiz');
    }
    return quizRes;
  }

  async findById(id: string): Promise<any> {
    return await this.quizModel
      .findById(id)
      .populate('owner')
      .populate('questions');
  }

  async findAll(): Promise<any> {
    return await this.quizModel.find().populate('owner').populate('questions');
  }

  async findByOwner(ownerId: string): Promise<any> {
    return await this.quizModel
      .find({
        owner: Types.ObjectId.createFromHexString(ownerId),
      })
      .populate('owner')
      .populate('questions')
      .sort({ createdAt: -1 });
  }

  async update(id: string, quiz: any): Promise<any> {
    return await this.quizModel.findByIdAndUpdate(id, quiz, { new: true });
  }

  async delete(id: string): Promise<any> {
    const quiz = await this.quizModel.findByIdAndDelete(id);
    if (!quiz) {
      throw new Error('Quiz not found');
    }
    return quiz;
  }

  async addQuestion(quizId: string, questionId: string): Promise<any> {
    const quiz = await this.quizModel
      .findByIdAndUpdate(
        quizId,
        {
          $addToSet: {
            questions: Types.ObjectId.createFromHexString(questionId),
          },
        },
        { new: true },
      )
      .populate('owner')
      .populate('questions');

    if (!quiz) {
      throw new Error('Quiz not found');
    }
    return quiz;
  }

  async removeQuestion(quizId: string, questionId: string): Promise<any> {
    const quiz = await this.quizModel
      .findByIdAndUpdate(
        quizId,
        {
          $pull: { questions: Types.ObjectId.createFromHexString(questionId) },
        },
        { new: true },
      )
      .populate('owner')
      .populate('questions');

    if (!quiz) {
      throw new Error('Quiz not found');
    }
    return quiz;
  }

  async duplicate(quizId: string): Promise<any> {
    const originalQuiz = await this.quizModel.findById(quizId);
    if (!originalQuiz) {
      throw new Error('Quiz not found');
    }

    const duplicatedQuiz = {
      title: `${originalQuiz.title} (Copy)`,
      questions: originalQuiz.questions,
      owner: originalQuiz.owner,
      settings: originalQuiz.settings,
    };

    const newQuiz = await this.quizModel.create(duplicatedQuiz);
    return newQuiz;
  }
}
