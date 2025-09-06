import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../../app/store";

export const selectJobsState = (s: RootState) => s.jobs;
export const selectJobs = createSelector(selectJobsState, (s) => s.items);
export const selectJobsStatus = createSelector(selectJobsState, (s) => s.status);
export const selectJobsError = createSelector(selectJobsState, (s) => s.error);
