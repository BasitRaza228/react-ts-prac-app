// src/presentation/components/AuthModal.tsx
import * as React from "react";
import { createPortal } from "react-dom";
import { z } from "zod";

// const firstFieldRef = React.useRef<HTMLInputElement>(null);


export type LoginValues = { email: string; password: string };
export type SignupValues = {
  firstName: string;
  lastName: string;
  dob: string; // yyyy-mm-dd
  email: string;
  password: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
  initialMode?: "login" | "signup";
  onLogin?: (values: LoginValues) => Promise<void> | void;
  onSignup?: (values: SignupValues) => Promise<void> | void;
};

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Minimum 8 characters"),
});

const signupSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  dob: z.string().min(1, "Date of birth is required"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Minimum 8 characters"),
});

export function AuthModal({
  open,
  onClose,
  initialMode = "login",
  onLogin,
  onSignup,
}: Props) {
  const [mode, setMode] = React.useState<"login" | "signup">(initialMode);
  const [submitting, setSubmitting] = React.useState(false);
  const [globalError, setGlobalError] = React.useState<string | null>(null);

  const [login, setLogin] = React.useState<LoginValues>({ email: "", password: "" });
  const [signup, setSignup] = React.useState<SignupValues>({
    firstName: "",
    lastName: "",
    dob: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const firstFieldRef = React.useRef<HTMLInputElement | null>(null);
  const titleId = "auth-modal-title";
  const descId = "auth-modal-desc";

  React.useEffect(() => {
    if (!open) return;
    setTimeout(() => firstFieldRef.current?.focus(), 0);
  }, [open, mode]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  React.useEffect(() => {
    // reset per open
    if (open) {
      setErrors({});
      setGlobalError(null);
    }
  }, [open, mode]);

  if (!open) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalError(null);
    setErrors({});
    try {
      setSubmitting(true);
      if (mode === "login") {
        const parsed = loginSchema.safeParse(login);
        if (!parsed.success) return setErrors(issuesToMap(parsed.error.issues));
        await onLogin?.(parsed.data);
        onClose();
      } else {
        const parsed = signupSchema.safeParse(signup);
        if (!parsed.success) return setErrors(issuesToMap(parsed.error.issues));
        await onSignup?.(parsed.data);
        onClose();
      }
    } catch (err: any) {
      setGlobalError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      aria-labelledby={titleId}
      aria-describedby={descId}
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal card */}
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900">
        {/* Header / Tabs */}
        <div className="mb-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`rounded-xl px-3 py-1.5 text-sm font-semibold transition ${
              mode === "login"
                ? "bg-secondary text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            }`}
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => setMode("signup")}
            className={`rounded-xl px-3 py-1.5 text-sm font-semibold transition ${
              mode === "signup"
                ? "bg-secondary text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            }`}
          >
            Sign up
          </button>

          <button
            type="button"
            onClick={onClose}
            className="ml-auto rounded-full p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800"
            aria-label="Close"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <h2 id={titleId} className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          {mode === "login" ? "Welcome back" : "Create your account"}
        </h2>
        <p id={descId} className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          {mode === "login"
            ? "Enter your email and password to continue."
            : "Fill in the details below to sign up."}
        </p>

        {globalError && (
          <div
            role="alert"
            aria-live="assertive"
            className="mt-3 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-600/40 dark:bg-red-500/10 dark:text-red-200"
          >
            {globalError}
          </div>
        )}

        <form onSubmit={submit} className="mt-5 space-y-4">
          {mode === "login" ? (
            <>
              <Field
                label="Email"
                type="email"
                value={login.email}
                onChange={(v) => setLogin((s) => ({ ...s, email: v }))}
                error={errors["email"]}
                inputRef={firstFieldRef}
              />
              <PasswordField
                label="Password"
                value={login.password}
                onChange={(v) => setLogin((s) => ({ ...s, password: v }))}
                error={errors["password"]}
              />
            </>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="First name"
                  value={signup.firstName}
                  onChange={(v) => setSignup((s) => ({ ...s, firstName: v }))}
                  error={errors["firstName"]}
                  inputRef={firstFieldRef}
                />
                <Field
                  label="Last name"
                  value={signup.lastName}
                  onChange={(v) => setSignup((s) => ({ ...s, lastName: v }))}
                  error={errors["lastName"]}
                />
              </div>
              <Field
                label="Date of birth"
                type="date"
                value={signup.dob}
                onChange={(v) => setSignup((s) => ({ ...s, dob: v }))}
                error={errors["dob"]}
              />
              <Field
                label="Email"
                type="email"
                value={signup.email}
                onChange={(v) => setSignup((s) => ({ ...s, email: v }))}
                error={errors["email"]}
              />
              <PasswordField
                label="Password"
                value={signup.password}
                onChange={(v) => setSignup((s) => ({ ...s, password: v }))}
                error={errors["password"]}
              />
            </>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center rounded-xl bg-secondary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2 dark:focus:ring-offset-zinc-900"
          >
            {submitting ? (
              <span className="inline-flex items-center gap-2">
                <Spinner /> {mode === "login" ? "Logging in…" : "Creating account…"}
              </span>
            ) : mode === "login" ? (
              "Log in"
            ) : (
              "Sign up"
            )}
          </button>

          <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
            {mode === "login" ? (
              <>
                Don’t have an account?{" "}
                <button
                  type="button"
                  className="font-semibold text-primary hover:underline dark:text-emerald-400"
                  onClick={() => setMode("signup")}
                >
                  Sign up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  className="font-semibold text-primary hover:underline dark:text-emerald-400"
                  onClick={() => setMode("login")}
                >
                  Log in
                </button>
              </>
            )}
          </p>
        </form>
      </div>
    </div>,
    document.body
  );
}

/* ------------------------------ Helpers ------------------------------ */

function issuesToMap(
  issues: { path: (string | number | symbol)[]; message: string }[]
) {
  const map: Record<string, string> = {};
  for (const i of issues) {
    const key = i.path
      .map((seg, idx) =>
        typeof seg === "number" ? `[${seg}]` : idx === 0 ? String(seg) : `.${String(seg)}`
      )
      .join("");
    if (!map[key]) map[key] = i.message;
  }
  return map;
}

// Field props
function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  inputRef,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: "text" | "email" | "password" | "date";
  inputRef?: React.Ref<HTMLInputElement>; // ← accepts RefObject, MutableRefObject, or callback ref
}) {
  const id = React.useId();
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
        {label}
      </span>
      <input
        ref={inputRef}           
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-xl border bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm outline-none transition
          dark:bg-zinc-900 dark:text-zinc-100
          ${error
            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500"
            : "border-zinc-300 focus:border-primary focus:ring-2 focus:ring-primary dark:border-zinc-700"}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
      />
      {error && (
        <span id={`${id}-err`} className="mt-1 block text-xs text-red-600 dark:text-red-400">
          {error}
        </span>
      )}
    </label>
  );
}

function PasswordField(props: Omit<React.ComponentProps<typeof Field>, "type">) {
  const [show, setShow] = React.useState(false);
  return (
    <div>
      <div className="flex items-end gap-2">
        <div className="flex-1">
          <Field {...props} type={show ? "text" : "password"} />
        </div>
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="mb-1 inline-flex items-center rounded-lg border border-zinc-300 px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {show ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}

function Spinner() {
  return (
    <span
      className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent align-[-0.125em]"
      aria-hidden="true"
    />
  );
}

function CloseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path d="M6 6l12 12M6 18 18 6" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

/// field props


