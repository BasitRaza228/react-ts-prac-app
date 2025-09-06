// src/presentation/features/apply/types.ts
export type Education = {
  degree: string;
  institute: string;
  startYear: string; // keep strings in UI; zod will coerce to number
  endYear: string;
};

export type Project = {
  name: string;
  description: string;
};

export type Experience = {
  company: string;
  role: string;
  startDate: string; // yyyy-mm-dd
  endDate: string;   // yyyy-mm-dd (can be empty)
  projects: Project[];
};

export type Certification = {
  name: string;
  issuer: string;
  issuedOn: string; // yyyy-mm-dd
};

export type ApplyForm = {
  education: Education[];
  experience: Experience[];
  certifications: Certification[];
};

export type ErrorMap = Record<string, string>; // key like "education[0].degree"
