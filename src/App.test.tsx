// src/App.test.tsx
import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom"; // CRA auto-loads from setupTests; explicit import also works.
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import App from "./App";
import jobsReducer from "./presentation/features/jobs/jobsSlice";
import type { Job } from "./domain/entities/Job";

// ---- Fake services (use cases) ----
type Services = {
  fetchJobs: { execute: (args: any) => Promise<Job[]> };
  toggleSavedJob: { execute: (id: string) => Promise<Job> };
  setAppliedStatus: { execute: (id: string, applied: boolean) => Promise<Job> };
};

// Seed data stored in-memory so toggle/apply can mutate predictably
const seedJobs: Job[] = [
  {
    "id": "2",
    "title": "Frontend Developer",
    "saved": true,
    "applied": true,
    "description": "Work on modern UI with Tailwind and Redux Toolkit.",
    "responsibilities": [
      "Implement pixel-perfect UIs",
      "Own complex state with RTK",
      "Write tests with RTL/Vitest"
    ],
    "location": "Karachi",
    "salaryRange": "PKR 200k–350k/mo"
  },
    {
    "id": "1",
    "title": "Senior Software Engineer",
    "saved": false,
    "applied": false,
    "description": "Own key features, mentor teammates, and collaborate with product/design.",
    "responsibilities": [
      "Design and build React features",
      "Review PRs and mentor juniors",
      "Collaborate with design and product",
      "Improve performance and DX"
    ],
    "location": "Remote",
    "salaryRange": "PKR 300k–500k/mo"
  },
];

function makeFakeServices(initial: Job[] = seedJobs): Services {
  // Keep an internal copy so service methods can simulate server-side updates
  let state = [...initial];

  return {
    fetchJobs: {
      execute: async () => {
        // simulate slight async
        await Promise.resolve();
        return [...state];
      },
    },
    toggleSavedJob: {
      execute: async (id: string) => {
        await Promise.resolve();
        state = state.map((j) => (j.id === id ? { ...j, saved: !j.saved } : j));
        return state.find((j) => j.id === id)!;
      },
    },
    setAppliedStatus: {
      execute: async (id: string, applied: boolean) => {
        await Promise.resolve();
        state = state.map((j) => (j.id === id ? { ...j, applied } : j));
        return state.find((j) => j.id === id)!;
      },
    },
  };
}

// Build a store that injects our fake services into thunk extraArgument
function makeTestStore(services: Services) {
  return configureStore({
    reducer: { jobs: jobsReducer },
    middleware: (getDefault) => getDefault({ thunk: { extraArgument: services } }),
  });
}

function renderWithStore() {
  const services = makeFakeServices();
  const store = makeTestStore(services);
  return render(
    <Provider store={store}>
      <App />
    </Provider>
  );
}

describe("<App />", () => {
  test("renders jobs from use case and shows titles", async () => {
    renderWithStore();

    // JobsPage fires fetch on mount; wait for one of the titles to appear
    expect(await screen.findByText("Senior Engineer")).toBeInTheDocument();
    expect(screen.getByText(/Frontend Dev/i)).toBeInTheDocument();

    // Loading should be gone by now
    expect(screen.queryByText(/Loading…/i)).not.toBeInTheDocument();
  });

  test("toggles Save → Saved via thunk/use case", async () => {
    renderWithStore();

    // Ensure jobs rendered
    await screen.findByText("Senior Engineer");

    // Initially, there should be 0 'Saved' buttons
    expect(screen.queryAllByRole("button", { name: /saved/i })).toHaveLength(0);

    // Click the first 'Save' button (there are two cards initially)
    const saveButtons = screen.getAllByRole("button", { name: /save/i });
    fireEvent.click(saveButtons[0]);

    // After toggle, exactly one button should read 'Saved'
    await waitFor(() => {
      expect(screen.getAllByRole("button", { name: /saved/i })).toHaveLength(1);
    });
  });

  test("marks a job applied and reflects the new button label", async () => {
    renderWithStore();
    await screen.findByText("Senior Engineer");

    // Find the first "Mark Applied" button and click
    const applyButtons = screen.getAllByRole("button", { name: /mark applied/i });
    fireEvent.click(applyButtons[0]);

    // After the thunk resolves, the same spot should show "Mark Unapplied"
    await waitFor(() => {
      expect(screen.getAllByRole("button", { name: /mark unapplied/i })).toHaveLength(1);
    });
  });
});

// import React from 'react';
// import { render, screen } from '@testing-library/react';
// // import App from './App';
// import { AppRouter } from './presentation/routes/AppRouter';

// test('renders learn react link', () => {
//   render(<AppRouter />);
//   const linkElement = screen.getByText(/learn react/i);
//   expect(linkElement).toBeInTheDocument();
// });
