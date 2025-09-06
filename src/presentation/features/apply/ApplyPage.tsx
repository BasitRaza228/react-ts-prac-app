// src/presentation/features/apply/ApplyPage.tsx
import * as React from "react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import {
  addEducation, removeEducation, updateEducation,
  addExperience, removeExperience, updateExperience,
  addProject, removeProject, updateProject,
  addCertification, removeCertification, updateCertification,
  submitApplicationThunk, selectApplyForm, selectApplyErrors, selectApplyStatus, selectSubmitMessage, clearErrors,
} from "./applySlice";
import { AuthModal } from "../../../shared/components/AuthModal";

export default function ApplyPage() {
  const dispatch = useAppDispatch();
  const form = useAppSelector(selectApplyForm);
  const errors = useAppSelector(selectApplyErrors);
  const status = useAppSelector(selectApplyStatus);
  const submitMessage = useAppSelector(selectSubmitMessage);

  React.useEffect(() => {
    // clear stale errors when page mounts
    dispatch(clearErrors());
  }, [dispatch]);

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <div>
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
        Job Application
      </h1>
      </div>

      {/* Education */}
      <Section title="Education details" subtitle="Add your degrees and schools">
        {form.education.map((e, i) => (
          <Card key={i}>
            <Grid cols={2}>
              <Field
                label="Degree"
                value={e.degree}
                onChange={(v) => dispatch(updateEducation({ index: i, patch: { degree: v } }))}
                error={errors[`education[${i}].degree`]}
              />
              <Field
                label="Institute"
                value={e.institute}
                onChange={(v) => dispatch(updateEducation({ index: i, patch: { institute: v } }))}
                error={errors[`education[${i}].institute`]}
              />
              <Field
                label="Start year"
                value={e.startYear}
                onChange={(v) => dispatch(updateEducation({ index: i, patch: { startYear: v } }))}
                error={errors[`education[${i}].startYear`]}
              />
              <Field
                label="End year"
                value={e.endYear}
                onChange={(v) => dispatch(updateEducation({ index: i, patch: { endYear: v } }))}
                error={errors[`education[${i}].endYear`]}
              />
            </Grid>
            <div className="mt-3 flex justify-end">
              <Button tone="danger" onClick={() => dispatch(removeEducation(i))} disabled={form.education.length <= 1}>
                Remove education
              </Button>
            </div>
          </Card>
        ))}
        <Button onClick={() => dispatch(addEducation())}>+ Add education</Button>
      </Section>

      {/* Experience */}
      <Section className="mt-10" title="Work experience" subtitle="Include your projects under each role">
        {form.experience.map((exp, i) => (
          <Card key={i}>
            <Grid cols={2}>
              <Field
                label="Company"
                value={exp.company}
                onChange={(v) => dispatch(updateExperience({ index: i, patch: { company: v } }))}
                error={errors[`experience[${i}].company`]}
              />
              <Field
                label="Role"
                value={exp.role}
                onChange={(v) => dispatch(updateExperience({ index: i, patch: { role: v } }))}
                error={errors[`experience[${i}].role`]}
              />
              <Field
                label="Start date"
                type="date"
                value={exp.startDate}
                onChange={(v) => dispatch(updateExperience({ index: i, patch: { startDate: v } }))}
                error={errors[`experience[${i}].startDate`]}
              />
              <Field
                label="End date"
                type="date"
                value={exp.endDate}
                onChange={(v) => dispatch(updateExperience({ index: i, patch: { endDate: v } }))}
                error={errors[`experience[${i}].endDate`]}
              />
            </Grid>

            {/* Projects */}
            <div className="mt-6">
              <h4 className="mb-2 text-sm font-semibold text-zinc-800 dark:text-zinc-200">Projects</h4>
              <div className="space-y-3">
                {exp.projects.map((p, j) => (
                  <div key={j} className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-700">
                    <Grid cols={2}>
                      <Field
                        label="Project name"
                        value={p.name}
                        onChange={(v) =>
                          dispatch(updateProject({ expIndex: i, projIndex: j, patch: { name: v } }))
                        }
                        error={errors[`experience[${i}].projects[${j}].name`]}
                      />
                      <Field
                        label="Description"
                        value={p.description}
                        onChange={(v) =>
                          dispatch(updateProject({ expIndex: i, projIndex: j, patch: { description: v } }))
                        }
                        error={errors[`experience[${i}].projects[${j}].description`]}
                      />
                    </Grid>
                    <div className="mt-3 flex justify-end">
                      <Button tone="danger" onClick={() => dispatch(removeProject({ expIndex: i, projIndex: j }))}>
                        Remove project
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3">
                <Button onClick={() => dispatch(addProject({ expIndex: i }))}>+ Add project</Button>
              </div>
            </div>

            <div className="mt-4 flex justify-end">
              <Button tone="danger" onClick={() => dispatch(removeExperience(i))} disabled={form.experience.length <= 1}>
                Remove experience
              </Button>
            </div>
          </Card>
        ))}
        <Button onClick={() => dispatch(addExperience())}>+ Add experience</Button>
      </Section>

      {/* Certifications */}
      <Section className="mt-10" title="Certifications (optional)">
        {form.certifications.map((c, i) => (
          <Card key={i}>
            <Grid cols={3}>
              <Field
                label="Certification name"
                value={c.name}
                onChange={(v) => dispatch(updateCertification({ index: i, patch: { name: v } }))}
                error={errors[`certifications[${i}].name`]}
              />
              <Field
                label="Issuer"
                value={c.issuer}
                onChange={(v) => dispatch(updateCertification({ index: i, patch: { issuer: v } }))}
              />
              <Field
                label="Issued on"
                type="date"
                value={c.issuedOn}
                onChange={(v) => dispatch(updateCertification({ index: i, patch: { issuedOn: v } }))}
              />
            </Grid>
            <div className="mt-3 flex justify-end">
              <Button tone="danger" onClick={() => dispatch(removeCertification(i))}>
                Remove certification
              </Button>
            </div>
          </Card>
        ))}
        <Button onClick={() => dispatch(addCertification())}>+ Add certification</Button>
      </Section>

      {/* Submit */}
      {Object.keys(errors).length > 0 && (
        <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-900 dark:border-amber-600/40 dark:bg-amber-500/10 dark:text-amber-200">
          Please fix the highlighted fields.
        </div>
      )}

      {submitMessage && (
        <div className="mt-6 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-900 dark:border-emerald-600/40 dark:bg-emerald-500/10 dark:text-emerald-200">
          {submitMessage}
        </div>
      )}

      <div className="mt-8 flex justify-end">
        <Button
          onClick={() => dispatch(submitApplicationThunk())}
          disabled={status === "validating" || status === "submitting"}
          tone="primary"
        >
          {status === "validating" || status === "submitting" ? "Submitting…" : "Submit application"}
        </Button>
      </div>
    </main>
  );
}

/* ---------------- UI helpers (Tailwind components) ---------------- */

function Section({
  title,
  subtitle,
  className = "",
  children,
}: React.PropsWithChildren<{ title: string; subtitle?: string; className?: string }>) {
  return (
    <section className={className} >
      <h2 className="mb-1 text-xl font-semibold text-zinc-900 dark:text-zinc-100">{title}</h2>
      {subtitle && <p className="mb-4 text-sm text-zinc-500 dark:text-zinc-400">{subtitle}</p>}
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Card({ children }: React.PropsWithChildren) {
  return (
    <div className="bg-blue-50 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      {children}
    </div>
  );
}

function Grid({ cols, children }: React.PropsWithChildren<{ cols: 2 | 3 }>) {
  return <div className={`grid gap-4 sm:grid-cols-${cols}`}>{children}</div>;
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: "text" | "date";
}) {
  const id = React.useId();
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-xl border bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm outline-none transition
          dark:bg-zinc-900 dark:text-zinc-100
          ${error
            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500"
            : "border-zinc-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 dark:border-zinc-700"}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <span id={`${id}-error`} className="mt-1 block text-xs text-red-600 dark:text-red-400">
          {error}
        </span>
      )}
    </label>
  );
}

function Button({
  children,
  onClick,
  tone = "default",
  disabled,
}: React.PropsWithChildren<{ onClick?: () => void; tone?: "default" | "danger" | "primary"; disabled?: boolean }>) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed dark:focus:ring-offset-zinc-900";
  const tones: Record<string, string> = {
    default: "bg-zinc-900 text-white hover:bg-zinc-800 focus:ring-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-600",
    primary: "bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-600",
  };
  return (
    <button type="button" className={`${base} ${tones[tone]}`} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
