import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Assessment } from '../schemas/assessment.schema';
import { Model, Types } from 'mongoose';

@Injectable()
export class AssessmentRepository {
  constructor(
    @InjectModel(Assessment.name) private assessmentModel: Model<Assessment>,
  ) {}

  async create(assessment: any): Promise<any> {
    const assessmentData = {
      ...assessment,
      owner: Types.ObjectId.createFromHexString(assessment.owner),
      quizzes: assessment.quizzes || [],
    };
    const assessmentRes = await this.assessmentModel.create(assessmentData);
    if (!assessmentRes) {
      throw new Error('Failed to create assessment');
    }
    return assessmentRes;
  }

  async findById(id: string): Promise<any> {
    return await this.assessmentModel
      .findById(id)
      .populate('owner')
      .populate('quizzes');
  }

  async findAll(): Promise<any> {
    return await this.assessmentModel
      .find()
      .populate('owner')
      .populate('quizzes');
  }

  async findByOwner(ownerId: string): Promise<any> {
    return await this.assessmentModel
      .find({
        owner: Types.ObjectId.createFromHexString(ownerId),
      })
      .populate('owner')
      .populate('quizzes')
      .sort({ createdAt: -1 });
  }

  async update(id: string, assessment: any): Promise<any> {
    return await this.assessmentModel.findByIdAndUpdate(id, assessment, {
      new: true,
    });
  }

  async delete(id: string): Promise<any> {
    const assessment = await this.assessmentModel.findByIdAndDelete(id);
    if (!assessment) {
      throw new Error('Assessment not found');
    }
    return assessment;
  }

  async addQuiz(assessmentId: string, quizId: string): Promise<any> {
    const assessment = await this.assessmentModel
      .findByIdAndUpdate(
        assessmentId,
        {
          $addToSet: {
            quizzes: Types.ObjectId.createFromHexString(quizId),
          },
        },
        { new: true },
      )
      .populate('owner')
      .populate('quizzes');

    if (!assessment) {
      throw new Error('Assessment not found');
    }
    return assessment;
  }

  async removeQuiz(assessmentId: string, quizId: string): Promise<any> {
    const assessment = await this.assessmentModel
      .findByIdAndUpdate(
        assessmentId,
        {
          $pull: { quizzes: Types.ObjectId.createFromHexString(quizId) },
        },
        { new: true },
      )
      .populate('owner')
      .populate('quizzes');

    if (!assessment) {
      throw new Error('Assessment not found');
    }
    return assessment;
  }

  async duplicate(assessmentId: string): Promise<any> {
    const originalAssessment =
      await this.assessmentModel.findById(assessmentId);
    if (!originalAssessment) {
      throw new Error('Assessment not found');
    }

    const duplicatedAssessment = {
      title: `${originalAssessment.title} (Copy)`,
      quizzes: originalAssessment.quizzes,
      owner: originalAssessment.owner,
      settings: originalAssessment.settings,
    };

    const newAssessment =
      await this.assessmentModel.create(duplicatedAssessment);
    return newAssessment;
  }
}
