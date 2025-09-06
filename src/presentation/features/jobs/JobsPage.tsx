import { useEffect } from "react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { fetchJobsThunk, setSearch, toggleSavedThunk, setAppliedStatusThunk } from "./jobsSlice";
import { selectJobs, selectJobsError, selectJobsStatus } from "./jobsSelectors";
import { JobCard } from "./JobCard";
import { HeaderAuthButton } from "./AuthButton";

export default function JobsPage() {
  const dispatch = useAppDispatch();
  const jobs = useAppSelector(selectJobs);
  const status = useAppSelector(selectJobsStatus);
  const error = useAppSelector(selectJobsError);
  const search = useAppSelector((s) => s.jobs.query.search);

  useEffect(() => {
    dispatch(fetchJobsThunk());
  }, [dispatch, search]);

  return (
    <main className="mx-auto max-w-8xl px-4 pb-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
         Jobs
      </h1>
      <HeaderAuthButton/>
      </div>
      <div className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="mb-6 text-2xl font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
         Find jobs related to your profession
        </h1>
      <input
        placeholder="Search jobs..."
        value={search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
        className="mb-6 w-full rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 placeholder-zinc-400 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder-zinc-500"
      />

      {status === "loading" && (
        <div className="mb-4 text-sm text-zinc-500">Loading…</div>
      )}
      {status === "failed" && (
        <div className="mb-4 text-sm font-medium text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      <div className="space-y-6">
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            onToggleSaved={(id) => dispatch(toggleSavedThunk(id))}
            onSetApplied={(id, applied) =>
              dispatch(setAppliedStatusThunk({ id, applied }))
            }
          />
        ))}
      </div>
      </div>
    </main>
  );
}
