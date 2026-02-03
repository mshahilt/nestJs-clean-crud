import { Inject, Injectable } from "@nestjs/common";
import { BusinessException } from "src/common/exceptions/business.exception";
import { Job } from "src/domain/entities/job/job.entity";
import { JobProps } from "src/domain/entities/job/job.props";
import type { JobRepository } from "src/domain/repositories/job.repository";
import { CreateJobDto } from "./dto/create-job.dto";
import { UpdateJobDto } from "./dto/update-job.dto";
import { JOB_REPOSITORY } from "./job-repository.token";

@Injectable()
export class JobsService {
  constructor(
    @Inject(JOB_REPOSITORY)
    private readonly jobRepo: JobRepository,
  ) {}

  async create(data: CreateJobDto) {
    try {
      const job = Job.create({
        title: data.title,
        company: data.company,
        location: data.location,
      });
      return await this.jobRepo.create(job);
    } catch (error) {
      throw new BusinessException("INVALID_JOB", "Invalid job data", 400);
    }
  }

  async findAll() {
    return await this.jobRepo.findAll();
  }

  async findOne(id: string) {
    const job = await this.jobRepo.findById(id);
    if (!job) {
      throw new BusinessException("JOB_NOT_FOUND", "Job not found", 404);
    }
    return job;
  }

  async update(id: string, data: UpdateJobDto) {
    try {
      const updated = await this.jobRepo.update(id, data as Partial<JobProps>);
      if (!updated) {
        throw new BusinessException("JOB_NOT_FOUND", "Job not found", 404);
      }
      return updated;
    } catch (error) {
      if (error instanceof BusinessException) {
        throw error;
      }
      throw new BusinessException("INVALID_JOB", "Invalid job data", 400);
    }
  }

  async delete(id: string) {
    const existing = await this.jobRepo.findById(id);
    if (!existing) {
      throw new BusinessException("JOB_NOT_FOUND", "Job not found", 404);
    }
    await this.jobRepo.delete(id);
    return { deleted: true };
  }
}
