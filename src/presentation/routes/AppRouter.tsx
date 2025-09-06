import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import JobsPage from "../features/jobs/JobsPage";
import ApplyPage from "../features/apply/ApplyPage";

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<JobsPage />} />
        <Route path="/jobs/:id/apply" element={<ApplyPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
