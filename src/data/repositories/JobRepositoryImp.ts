import type { Job } from "../../domain/entities/Job";
import type { JobRepository, JobQuery } from "../../domain/repositories/JobRepository";
import { JobMapper } from "../mappers/JobMapper";
import { JobApi } from "../datasources/http/JobApi";
import { JobLocal } from "../datasources/local/JobLocal";

export class JobRepositoryImpl implements JobRepository {
  constructor(private api: JobApi, private local: JobLocal) {}

  async list(params: JobQuery): Promise<Job[]> {
    const dto = await this.api.list({
      q: params.search,
      page: params.page,
      pageSize: params.pageSize,
    });
    this.local.save(dto);
    return dto.map(JobMapper.toDomain);
  }

  async toggleSaved(id: string): Promise<Job> {
    const dto = await this.api.toggleSaved(id);
    return JobMapper.toDomain(dto);
  }

  async setApplied(id: string, applied: boolean): Promise<Job> {
    const dto = await this.api.setApplied(id, applied);
    return JobMapper.toDomain(dto);
  }
}
