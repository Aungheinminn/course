import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema({ timestamps: true })
export class Question {
  @Prop({ type: String, required: true })
  content: string;

  @Prop({
    type: String,
    required: true,
    enum: ['true-false', 'multi-choice', 'word-bank'],
  })
  type: string;

  @Prop({
    type: [
      {
        text: { type: String, required: true },
        isCorrect: { type: Boolean, required: true, default: false },
        order: { type: Number, required: false },
      },
    ],
    required: true,
  })
  options: { text: string; isCorrect: boolean; order: number }[];

  @Prop({ type: String, required: true })
  explanation: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  owner: Types.ObjectId;

  @Prop({ type: [String], required: true })
  tags: string[];
}

export const QuestionSchema = SchemaFactory.createForClass(Question);

QuestionSchema.path('options').validate({
  validator: function (options: { text: string; isCorrect: boolean }[]) {

    const type = this.type;

    if (type === 'true-false') {
      return options.length === 2;
    }
    return options.length >= 2;
  },
  message: 'At least two options are required',
});

QuestionSchema.index({ owner: 1, tags: 1 });
