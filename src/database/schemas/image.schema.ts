import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema()
export class Image {
  @Prop({ type: String, required: true })
  filename: string;

  @Prop({ type: String, required: true })
  url: string;

  @Prop({ type: String, required: true })
  mimetype: string;

  @Prop({ type: Number, required: true })
  size: number;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: string;

  @Prop({ type: String, arequired: true })
  type: string;
}


export const ImageSchema = SchemaFactory.createForClass(Image);
ImageSchema.index({ userId: 1, type: 1 }, { unique: true })
