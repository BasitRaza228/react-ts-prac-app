import { axiosClient } from "./axiosClient";

// Raw DTOs from your backend (keep distinct from domain)
export interface JobDTO {
  id: string;
  title: string;
  saved: boolean;
  applied: boolean;
  description: string;
  responsibilities: string[];   // list of bullet points
  location: string;
  salaryRange: string;          // e.g., "PKR 300k–500k/mo"
}
export interface ListJobsParamsDTO {
  q?: string;
  page?: number;
  pageSize?: number;
}

export class JobApi {
  async list(params: ListJobsParamsDTO): Promise<JobDTO[]> {
    const { data } = await axiosClient.get<JobDTO[]>("/jobs", { params });
    return data;
  }

  async toggleSaved(id: string): Promise<JobDTO> {
    console.log("toggleSaved");
    const { data } = await axiosClient.post<JobDTO>(`/jobs/${id}/toggleSaved`);
    return data;
  }

  async setApplied(id: string, applied: boolean): Promise<JobDTO> {
    console.log("setApplied");
    const { data } = await axiosClient.post<JobDTO>(`/jobs/${id}/applied`);
    return data;
  }
}
