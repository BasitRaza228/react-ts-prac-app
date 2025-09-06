import type { Job } from "../entities/Job";
import type { JobRepository, JobQuery } from "../repositories/JobRepository";

export class FetchJobs {
  constructor(private repo: JobRepository) {}
  execute(params: JobQuery): Promise<Job[]> {
    return this.repo.list(params);
  }
}