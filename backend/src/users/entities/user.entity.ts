import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  @Prop({
    required: [true, 'Name is required'],
    trim: true,
  })
  name: string;

  @Prop({
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
  })
  email: string;

  @Prop({
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
  })
  username: string;

  @Prop({
    required: [true, 'Password is required'],
  })
  password: string;

  @Prop({
    required: [true, 'Phone number is required'],
    trim: true,
  })
  phoneNumber: string;

  @Prop({
    default: 'default-profile.png',
    trim: true,
  })
  profilePicture: string;

  @Prop({
    default: 'user',
    trim: true,
  })
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
