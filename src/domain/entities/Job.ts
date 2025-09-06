export interface Job {
  id: string;
  title: string;
  saved: boolean;
  applied: boolean;
  description: string;
  responsibilities: string[]; // can be newline, bullet, or comma separated
  location: string;
  salaryRange: string;
}