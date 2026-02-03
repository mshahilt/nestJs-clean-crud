import { JobProps } from "./job.props";

export class Job {
  private constructor(private readonly props: JobProps) {}

  static create(props: JobProps): Job {
    if (!props.title?.trim()) {
      throw new Error("Invalid title");
    }
    if (!props.company?.trim()) {
      throw new Error("Invalid company");
    }
    return new Job(props);
  }

  get id() {
    return this.props._id;
  }

  get title() {
    return this.props.title;
  }

  get company() {
    return this.props.company;
  }

  get location() {
    return this.props.location;
  }

  toJSON() {
    return {
      _id: this.props._id,
      title: this.props.title,
      company: this.props.company,
      location: this.props.location,
    };
  }
}
