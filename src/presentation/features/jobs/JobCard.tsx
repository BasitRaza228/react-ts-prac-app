import { Link } from "react-router-dom";
import type { Job } from "../../../domain/entities/Job";
import { HeaderAuthButton } from "./AuthButton";

export function JobCard({
  job,
  onToggleSaved,
  onSetApplied,
}: {
  job: Job;
  onToggleSaved: (id: string) => void;
  onSetApplied: (id: string, applied: boolean) => void;
}) {
  const points = job.responsibilities;
  return (
    <article
      className="group relative w-full rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition
                 hover:-translate-y-0.5 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 my-5"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {job.title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <Badge icon={<MapPinIcon className="h-4 w-4" />}>{job.location}</Badge>
            <Badge icon={<CurrencyIcon className="h-4 w-4" />}>{job.salaryRange}</Badge>
            {/* {job.applied && (
              <Badge tone="success" icon={<CheckIcon className="h-4 w-4" />}>
                Applied
              </Badge>
            )}
            {job.saved && (
              <Badge tone="amber" icon={<StarSolidIcon className="h-4 w-4" />}>
                Saved
              </Badge>
            )} */}
          </div>
        </div>

        {/* Save / Unsave */}
        {/* <button
          type="button"
          onClick={() => onToggleSaved(job.id)}
          aria-pressed={job.saved}
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition
            ${job.saved
              ? "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200"
              : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"}`}
        >
          {job.saved ? (
            <>
              <StarSolidIcon className="h-4 w-4" />
              Saved
            </>
          ) : (
            <>
              <StarIcon className="h-4 w-4" />
              Save
            </>
          )}
        </button> */}
      </div>

      {/* Description */}
      <p className="mt-4 text-sm leading-6 text-zinc-700 line-clamp-3 dark:text-zinc-300">
        {job.description}
      </p>

      {/* Responsibilities */}
      {points.length > 0 && (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
          {points.slice(0, 4).map((p, i) => (
            <li key={i}>{p}</li>
          ))}
          {points.length > 4 && (
            <li className="list-none pl-0 text-zinc-500 dark:text-zinc-400">…</li>
          )}
        </ul>
      )}

      {/* Footer actions */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            to={`/jobs/${job.id}/apply`}
            className="inline-flex items-center rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary50 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2 dark:focus:ring-offset-zinc-900"
          >
            {job.applied ? "Edit application" : "Apply now"}
          </Link>
        {/* <button
          type="button"
          onClick={() => onSetApplied(job.id, !job.applied)}
          className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition
            focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-zinc-900
            ${job.applied
              ? "bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-600"
              : "bg-zinc-900 text-white hover:bg-zinc-800 focus:ring-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"}`}
        >
          {job.applied ? (
            <>
              <CheckIcon className="h-4 w-4" />
              Mark Unapplied
            </>
          ) : (
            <>
              <ClipboardIcon className="h-4 w-4" />
              Mark Applied
            </>
          )}
        </button> */}

        <div className="ml-auto text-xs text-zinc-400 transition group-hover:text-zinc-500 dark:text-zinc-500 dark:group-hover:text-zinc-400">
          ID: {job.id}
        </div>
      </div>
    </article>
  );
}

/* ------------------------------- Badge ------------------------------- */

function Badge({
  children,
  icon,
  tone = "zinc",
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
  tone?: "zinc" | "amber" | "success";
}) {
  const styles: Record<string, string> = {
    zinc:
      "bg-secondary text-white",
    amber:
      "border-amber-200 bg-secondary50 text-white dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200",
    success:
      "border-emerald-200 bg-secondary text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${styles[tone]}`}
    >
      {icon}
      {children}
    </span>
  );
}

/* ------------------------------- Icons ------------------------------- */
/* Inline SVGs (no extra deps). Tailwind colors inherit from parent text color. */

function StarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <path d="m12 17.27-5.18 3.04 1.64-5.81L3 9.74l6-.52L12 3l3 6.22 6 .52-5.46 4.76 1.64 5.81z" />
    </svg>
  );
}
function StarSolidIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}
function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ClipboardIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <path d="M9 5h6m-7 4h8m-8 4h8M9 3h6a2 2 0 0 1 2 2v0a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2v0a2 2 0 0 1 2-2Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function MapPinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <path d="M12 21s-7-4.35-7-10a7 7 0 0 1 14 0c0 5.65-7 10-7 10Z" />
      <circle cx="12" cy="11" r="2.5" />
    </svg>
  );
}
function CurrencyIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <path d="M12 3v18M7 6.5h6a4.5 4.5 0 1 1 0 9H9.5M7 18h10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}