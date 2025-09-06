import type { Job } from "../../domain/entities/Job";
import type { JobDTO } from "../datasources/http/JobApi";

export const JobMapper = {
  toDomain(dto: JobDTO): Job {
    return { ...dto };
  },
  toDTO(entity: Job): JobDTO {
    return { ...entity };
  },
};
