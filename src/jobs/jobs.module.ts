import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { MangoJobRepository } from "src/infrastructure/persistence/mongoose/job.repository.impl";
import { JOB_REPOSITORY } from "./job-repository.token";
import { JobsController } from "./jobs.controller";
import { JobsService } from "./jobs.service";
import { Job, JobSchema } from "./jobs.schema";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Job.name, schema: JobSchema }]),
  ],
  controllers: [JobsController],
  providers: [
    JobsService,
    {
      provide: JOB_REPOSITORY,
      useClass: MangoJobRepository,
    },
  ],
  exports: [JOB_REPOSITORY],
})
export class JobsModule {}
