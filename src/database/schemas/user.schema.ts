import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Factory } from 'nestjs-seeder';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  @Factory((faker) => faker?.internet.email())
  @Prop({ type: String, required: true })
  email: string;

  @Factory((faker) => faker?.internet.password())
  @Prop({ type: String, required: true })
  password: string;

  @Factory((faker) => faker?.person.fullName())
  @Prop({ type: String, required: true })
  username: string;

  @Factory(() => 'student')
  @Prop({ type: String, required: true })
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
