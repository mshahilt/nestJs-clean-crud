import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Job as JobEntity } from "src/domain/entities/job/job.entity";
import { JobProps } from "src/domain/entities/job/job.props";
import { JobRepository } from "src/domain/repositories/job.repository";
import { Job as JobDocument } from "src/jobs/jobs.schema";
import { JobMapper } from "./job.mapper";

@Injectable()
export class MangoJobRepository implements JobRepository {
  constructor(
    @InjectModel(JobDocument.name)
    private readonly jobModel: Model<JobDocument>,
  ) {}

  async create(job: JobEntity): Promise<JobEntity> {
    const created = await this.jobModel.create(JobMapper.toPersistence(job));
    return JobMapper.toDomain(created);
  }

  async findAll(): Promise<JobEntity[]> {
    const docs = await this.jobModel.find().exec();
    return docs.map((doc) => JobMapper.toDomain(doc));
  }

  async findById(id: string): Promise<JobEntity | null> {
    const doc = await this.jobModel.findById(id).exec();
    return doc ? JobMapper.toDomain(doc) : null;
  }

  async update(id: string, job: Partial<JobProps>): Promise<JobEntity | null> {
    const doc = await this.jobModel
      .findByIdAndUpdate(id, job, { new: true })
      .exec();
    return doc ? JobMapper.toDomain(doc) : null;
  }

  async delete(id: string): Promise<void> {
    await this.jobModel.findByIdAndDelete(id).exec();
  }
}
