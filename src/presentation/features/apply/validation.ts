// src/presentation/features/apply/validation.ts
import { z } from "zod";

import type { ApplyForm } from "./types";

const EducationSchema = z.object({
  degree: z.string().min(2, "Degree is required"),
  institute: z.string().min(2, "Institute is required"),
  startYear: z.coerce.number().int().min(1950).max(2100),
  endYear: z.coerce.number().int().min(1950).max(2100),
}).superRefine((val, ctx) => {
  if (val.endYear < val.startYear) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "End year must be greater than or equal to start year",
      path: ["endYear"],
    });
  }
});

const ProjectSchema = z.object({
  name: z.string().min(2, "Project name is required"),
  description: z.string().min(5, "Project description is required"),
});

const ExperienceSchema = z.object({
  company: z.string().min(2, "Company is required"),
  role: z.string().min(2, "Role is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional().default(""),
  projects: z.array(ProjectSchema).min(0),
}).superRefine((val, ctx) => {
  if (val.endDate && val.endDate < val.startDate) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "End date must be after start date",
      path: ["endDate"],
    });
  }
});

const CertificationSchema = z.object({
  name: z.string().min(2, "Certification name is required"),
  issuer: z.string().optional().default(""),
  issuedOn: z.string().optional().default(""),
});

export const ApplyFormSchema = z.object({
  education: z.array(EducationSchema).min(1, "Add at least one education entry"),
  experience: z.array(ExperienceSchema).min(0),
  certifications: z.array(CertificationSchema).min(0),
});

export function validate(form: ApplyForm) {
  const result = ApplyFormSchema.safeParse(form);
  if (result.success) return { ok: true as const, value: result.data };
  const errorMap: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const key = pathToKey(issue.path);
    // Only keep first error per key for brevity
    if (!errorMap[key]) errorMap[key] = issue.message;
  }
  return { ok: false as const, errorMap };
}

// function pathToKey(path: (string | number)[]) {
//   // e.g., ["education", 0, "degree"] -> "education[0].degree"
//   return path
//     .map((p, i) => (typeof p === "number" ? `[${p}]` : i === 0 ? String(p) : `.${p}`))
//     .join("");
// }


function pathToKey(path: z.core.$ZodIssue["path"]): string {
  return path
    .map((seg, i) =>
      typeof seg === "number"
        ? `[${seg}]`
        : i === 0
          ? String(seg)
          : `.${String(seg)}`
    )
    .join("");
}