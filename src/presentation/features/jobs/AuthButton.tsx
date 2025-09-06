import { useState } from "react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { AuthModal, LoginValues, SignupValues } from "../../../shared/components/AuthModal";
// import { loginThunk, signupThunk } from "../presentation/features/auth/authSlice";

export function HeaderAuthButton() {
  const [open, setOpen] = useState(false);
  const dispatch = useAppDispatch();

  const onLogin = async (v: LoginValues) => {
    // await dispatch(loginThunk(v)).unwrap();
    console.log("login", v);
  };
  const onSignup = async (v: SignupValues) => {
    // await dispatch(signupThunk(v)).unwrap();
    console.log("signup", v);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
      >
        Log in / Sign up
      </button>

      <AuthModal open={open} onClose={() => setOpen(false)} onLogin={onLogin} onSignup={onSignup} />
    </>
  );
}