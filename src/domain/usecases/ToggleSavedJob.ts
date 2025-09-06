import type { Job } from "../entities/Job";
import type { JobRepository } from "../repositories/JobRepository";

export class ToggleSavedJob {
  constructor(private repo: JobRepository) {}
  execute(id: string): Promise<Job> {
    return this.repo.toggleSaved(id);
  }
}