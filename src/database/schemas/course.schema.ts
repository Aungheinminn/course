import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Factory } from 'nestjs-seeder';

export type CourseDocument = HydratedDocument<Course>;

@Schema({ timestamps: true })
export class Course {
  @Factory((faker) => faker?.company.catchPhrase())
  @Prop({ type: String, required: true })
  name: string;

  @Factory((faker) => faker?.lorem.paragraph())
  @Prop({ type: String, required: false })
  description: string;

  @Factory((faker, ctx) => ctx?.instructorId)
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  instructor_id: Types.ObjectId;

  @Factory((faker) =>
    faker?.helpers.arrayElement([
      'Programming',
      'Design',
      'Business',
      'Marketing',
      'Data Science',
    ]),
  )
  @Prop({ type: String, required: true })
  category: string;

  @Factory((faker) =>
    faker?.helpers.arrayElement(['Beginner', 'Intermediate', 'Advanced']),
  )
  @Prop({ type: String, required: true })
  level: string;

  @Factory((faker) => faker?.image.url())
  @Prop({ type: String, required: false })
  thumbnail: string;

  @Factory((faker) => faker?.datatype.boolean())
  @Prop({ type: Boolean, required: true })
  is_published: boolean;

  @Factory(() => [])
  @Prop({ type: [Types.ObjectId], ref: 'Module', required: true })
  modules: Types.ObjectId[];

  @Factory(() => [])
  @Prop({ type: Types.ObjectId, ref: 'Assessment' })
  assessments: Types.ObjectId;
}

export const CourseSchema = SchemaFactory.createForClass(Course);
CourseSchema.index({ name: 1, instructor_id: 1 }, { unique: true });
