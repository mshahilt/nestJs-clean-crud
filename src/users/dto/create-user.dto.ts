import { IsEmail, IsInt, IsMongoId, IsNotEmpty, IsOptional, Min } from "class-validator";

export class CreateUserDto {
    @IsNotEmpty()
    name: string;

    @IsEmail()
    email: string;

    @IsOptional()
    @IsInt()
    @Min(0)
    age?: number;

    @IsOptional()
    @IsMongoId()
    jobId?: string;
}
