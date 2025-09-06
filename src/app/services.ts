import { JobApi } from "../data/datasources/http/JobApi";
import { JobLocal } from "../data/datasources/local/JobLocal";
import { JobRepositoryImpl } from "../data/repositories/JobRepositoryImp";
import { FetchJobs } from "../domain/usecases/FetchJobs";
import { ToggleSavedJob } from "../domain/usecases/ToggleSavedJob";
import { SetAppliedStatus } from "../domain/usecases/SetAppliedStatus";

export function buildServices() {
  // datasources
  const jobApi = new JobApi();
  const jobLocal = new JobLocal();

  // repositories
  const jobRepo = new JobRepositoryImpl(jobApi, jobLocal);

  // use cases
  const fetchJobs = new FetchJobs(jobRepo);
  const toggleSavedJob = new ToggleSavedJob(jobRepo);
  const setAppliedStatus = new SetAppliedStatus(jobRepo);

  return { fetchJobs, toggleSavedJob, setAppliedStatus } as const;
}

export type Services = ReturnType<typeof buildServices>;
