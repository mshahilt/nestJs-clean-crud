import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Schema as MongooseSchema } from "mongoose";
import { Job } from "src/jobs/jobs.schema";

@Schema({ timestamps: true })
export class User extends Document {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: false })
    age?: number;

    @Prop({ type: MongooseSchema.Types.ObjectId, ref: Job.name, required: false })
    jobId?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
