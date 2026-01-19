import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema({ timestamps: true })
export class Assessment {
  @Prop({ type: String, required: true })
  title: string;

  @Prop({ type: [Types.ObjectId], ref: 'Quiz', required: true })
  quizzes: Types.ObjectId[];

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  owner: Types.ObjectId;

  @Prop({
    type: {
      passing_score: { type: Number, required: true, default: 70 },
    },
    required: true,
  })
  settings: {
    passing_score: number;
  };

  @Prop({ type: Boolean, required: true })
  isPublished: boolean;
}

export const AssessmentSchema = SchemaFactory.createForClass(Assessment);

AssessmentSchema.index({ owner: 1, title: 1 }, { unique: true });
