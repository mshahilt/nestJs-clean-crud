import { IsNotEmpty, IsOptional } from "class-validator";

export class CreateJobDto {
  @IsNotEmpty()
  title: string;

  @IsNotEmpty()
  company: string;

  @IsOptional()
  location?: string;
}
