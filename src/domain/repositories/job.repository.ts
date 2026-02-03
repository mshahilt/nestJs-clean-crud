import { Job } from "src/domain/entities/job/job.entity";
import { JobProps } from "src/domain/entities/job/job.props";

export interface JobRepository {
  create(job: Job): Promise<Job>;
  findAll(): Promise<Job[]>;
  findById(id: string): Promise<Job | null>;
  update(id: string, job: Partial<JobProps>): Promise<Job | null>;
  delete(id: string): Promise<void>;
}
