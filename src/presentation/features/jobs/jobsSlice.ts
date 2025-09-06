import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState, ThunkExtra } from "../../../app/store";
import type { Job } from "../../../domain/entities/Job";

interface JobsState {
  items: Job[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
  query: { search: string };
}

const initialState: JobsState = {
  items: [],
  status: "idle",
  query: { search: "" },
};

export const fetchJobsThunk = createAsyncThunk<
  Job[],
  void,
  { state: RootState; extra: ThunkExtra }
>("jobs/fetch", async (_void, { extra, getState }) => {
  const { fetchJobs } = extra;
  const { query } = getState().jobs;
  return await fetchJobs.execute({ search: query.search, page: 1, pageSize: 20 });
});

export const toggleSavedThunk = createAsyncThunk<Job, string, { extra: ThunkExtra }>(
  "jobs/toggleSaved",
  async (id, { extra }) => {
    const { toggleSavedJob } = extra;
    return await toggleSavedJob.execute(id);
  }
);

export const setAppliedStatusThunk = createAsyncThunk<
  Job,
  { id: string; applied: boolean },
  { extra: ThunkExtra }
>("jobs/applied", async ({ id, applied }, { extra }) => {
  const { setAppliedStatus } = extra;
  return await setAppliedStatus.execute(id, applied);
});

const jobsSlice = createSlice({
  name: "jobs",
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.query.search = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobsThunk.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(fetchJobsThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchJobsThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(toggleSavedThunk.fulfilled, (state, action) => {
        const updated = action.payload;
        const idx = state.items.findIndex((j) => j.id === updated.id);
        if (idx >= 0) state.items[idx] = updated;
      })
      .addCase(setAppliedStatusThunk.fulfilled, (state, action) => {
        const updated = action.payload;
        const idx = state.items.findIndex((j) => j.id === updated.id);
        if (idx >= 0) state.items[idx] = updated;
      });
  },
});

export const { setSearch } = jobsSlice.actions;
export default jobsSlice.reducer;
