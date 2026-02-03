import { Job as JobEntity } from "src/domain/entities/job/job.entity";
import { JobProps } from "src/domain/entities/job/job.props";
import { Job as JobDocument } from "src/jobs/jobs.schema";

export class JobMapper {
  static toDomain(doc: JobDocument): JobEntity {
    return JobEntity.create({
      _id: doc._id?.toString(),
      title: doc.title,
      company: doc.company,
      location: doc.location,
    });
  }

  static toPersistence(job: JobEntity): JobProps {
    return {
      _id: job.id,
      title: job.title,
      company: job.company,
      location: job.location,
    };
  }
}
