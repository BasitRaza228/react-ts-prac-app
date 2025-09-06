import type { JobDTO } from "../http/JobApi";

export class JobLocal {
  private key = "jobs_cache_v1";

  save(list: JobDTO[]): void {
    localStorage.setItem(this.key, JSON.stringify(list));
  }

  read(): JobDTO[] | null {
    const raw = localStorage.getItem(this.key);
    return raw ? (JSON.parse(raw) as JobDTO[]) : null;
  }
}