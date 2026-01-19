import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Factory } from 'nestjs-seeder';

export type ModuleDocument = HydratedDocument<Module>;

@Schema({ timestamps: true })
export class Module {
  @Factory((faker) => faker?.lorem.words(3))
  @Prop({ type: String, required: true })
  name: string;

  @Factory((faker) => faker?.lorem.sentence())
  @Prop({ type: String, required: false })
  description: string;

  @Factory((faker, ctx) => ctx?.courseId)
  @Prop({ type: Types.ObjectId, ref: 'Course', required: true })
  course_id: Types.ObjectId;

  @Factory(() => [])
  @Prop({ type: [Types.ObjectId], ref: 'Lesson', default: [] })
  lessons: Types.ObjectId[];

  @Factory(() => [])
  @Prop({ type: Types.ObjectId, ref: 'Assessment' })
  assessment: Types.ObjectId;
}

export const ModuleSchema = SchemaFactory.createForClass(Module);
ModuleSchema.index({ name: 1, course_id: 1 }, { unique: true });
