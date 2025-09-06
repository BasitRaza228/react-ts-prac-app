import type { Job } from "../entities/Job";

export interface JobQuery {
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface JobRepository {
  list(params: JobQuery): Promise<Job[]>;
  toggleSaved(id: string): Promise<Job>;
  setApplied(id: string, applied: boolean): Promise<Job>;
}
