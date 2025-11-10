import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';

export type AccountDocument = Account & mongoose.Document;

@Schema({ timestamps: true })
export class Account {
	@Prop({ unique: true })
	username: string;

	@Prop()
	password: string;
}

export const AccountSchema = SchemaFactory.createForClass(Account);
