// src/presentation/features/apply/applySlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../../app/store";
import { validate } from "./validation";
import type { ApplyForm, Education, Experience, Certification, ErrorMap, Project } from "./types";

type Status = "idle" | "validating" | "submitting" | "submitted" | "failed";

type ApplyState = {
  form: ApplyForm;
  errors: ErrorMap;
  status: Status;
  submitMessage?: string;
};

const initialState: ApplyState = {
  form: {
    education: [{ degree: "", institute: "", startYear: "", endYear: "" }],
    experience: [{ company: "", role: "", startDate: "", endDate: "", projects: [] }],
    certifications: [],
  },
  errors: {},
  status: "idle",
};

export const submitApplicationThunk = createAsyncThunk<
  { message: string },
  void,
  { state: RootState; rejectValue: ErrorMap }
>("apply/submit", async (_void, { getState, rejectWithValue }) => {
  const { form } = (getState() as RootState).apply;
  const v = validate(form);
  if (!v.ok) {
    return rejectWithValue(v.errorMap);
  }
  // Simulate API call
  await new Promise((r) => setTimeout(r, 600));
  return { message: "Application submitted successfully!" };
});

const slice = createSlice({
  name: "apply",
  initialState,
  reducers: {
    // ---------- Education ----------
    addEducation(state) {
      state.form.education.push({ degree: "", institute: "", startYear: "", endYear: "" });
    },
    removeEducation(state, action: PayloadAction<number>) {
      state.form.education.splice(action.payload, 1);
    },
    updateEducation(
      state,
      action: PayloadAction<{ index: number; patch: Partial<Education> }>
    ) {
      Object.assign(state.form.education[action.payload.index], action.payload.patch);
    },

    // ---------- Experience ----------
    addExperience(state) {
      state.form.experience.push({ company: "", role: "", startDate: "", endDate: "", projects: [] });
    },
    removeExperience(state, action: PayloadAction<number>) {
      state.form.experience.splice(action.payload, 1);
    },
    updateExperience(
      state,
      action: PayloadAction<{ index: number; patch: Partial<Experience> }>
    ) {
      Object.assign(state.form.experience[action.payload.index], action.payload.patch);
    },

    // Projects within an experience
    addProject(state, action: PayloadAction<{ expIndex: number }>) {
      state.form.experience[action.payload.expIndex].projects.push({ name: "", description: "" });
    },
    removeProject(state, action: PayloadAction<{ expIndex: number; projIndex: number }>) {
      state.form.experience[action.payload.expIndex].projects.splice(action.payload.projIndex, 1);
    },
    updateProject(
      state,
      action: PayloadAction<{
        expIndex: number;
        projIndex: number;
        patch: Partial<Project>;
      }>
    ) {
      Object.assign(
        state.form.experience[action.payload.expIndex].projects[action.payload.projIndex],
        action.payload.patch
      );
    },

    // ---------- Certifications ----------
    addCertification(state) {
      state.form.certifications.push({ name: "", issuer: "", issuedOn: "" });
    },
    removeCertification(state, action: PayloadAction<number>) {
      state.form.certifications.splice(action.payload, 1);
    },
    updateCertification(
      state,
      action: PayloadAction<{ index: number; patch: Partial<Certification> }>
    ) {
      Object.assign(state.form.certifications[action.payload.index], action.payload.patch);
    },

    // Errors
    clearErrors(state) {
      state.errors = {};
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitApplicationThunk.pending, (state) => {
        state.status = "validating";
        state.submitMessage = undefined;
      })
      .addCase(submitApplicationThunk.fulfilled, (state, action) => {
        state.status = "submitted";
        state.errors = {};
        state.submitMessage = action.payload.message;
      })
      .addCase(submitApplicationThunk.rejected, (state, action) => {
        state.status = "failed";
        state.errors = (action.payload as ErrorMap) ?? {};
      });
  },
});

export const {
  addEducation,
  removeEducation,
  updateEducation,
  addExperience,
  removeExperience,
  updateExperience,
  addProject,
  removeProject,
  updateProject,
  addCertification,
  removeCertification,
  updateCertification,
  clearErrors,
} = slice.actions;

export default slice.reducer;

export const selectApplyForm = (s: RootState) => s.apply.form;
export const selectApplyErrors = (s: RootState) => s.apply.errors;
export const selectApplyStatus = (s: RootState) => s.apply.status;
export const selectSubmitMessage = (s: RootState) => s.apply.submitMessage;
