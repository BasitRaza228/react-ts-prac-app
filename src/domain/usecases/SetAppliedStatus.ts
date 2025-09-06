import type { Job } from "../entities/Job";
import type { JobRepository } from "../repositories/JobRepository";

export class SetAppliedStatus {
  constructor(private repo: JobRepository) {}
  execute(id: string, applied: boolean): Promise<Job> {
    return this.repo.setApplied(id, applied);
  }
}
