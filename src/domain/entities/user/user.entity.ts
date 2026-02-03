import { UserProps } from "./user.props";

export class User {
  private constructor(private readonly props: UserProps) {}

  /* -------------- factory -------------- */
  static create(props: UserProps): User {
    if(!props.email.includes("@")) {
      throw new Error("Invalid email");
    }
    return new User(props);
  }

  /* -------------- getters -------------- */
  get id() {
    return this.props._id;
  }

  get name() {
    return this.props.name;
  }

  get email() {
    return this.props.email;
  }

  get age() {
    return this.props.age;
  }

  get jobId() {
    return this.props.jobId;
  }

  toJSON() {
    return {
      _id: this.props._id,
      name: this.props.name,
      email: this.props.email,
      age: this.props.age,
      jobId: this.props.jobId,
    };
  }
}
