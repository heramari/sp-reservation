// Login.jsx
import { useId, useState } from "react";
import { Link } from "react-router-dom";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-[#00A651]";

const INPUT =
  "box-border h-12 w-full rounded-xl border border-[#C7E3D4] " +
  "bg-white/95 px-4 text-sm text-[#0A5C32] " +
  "placeholder:text-[#7DA690] transition-colors " +
  "focus:border-[#00A651] focus:bg-white focus:outline-2 focus:outline-offset-0 " +
  "focus:outline-[#00A651]/20";

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
      />
      <path
        fill="#FF3D00"
        d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-12.034-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
      />
    </svg>
  );
}

function EyeIcon({ off }) {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
      {off && <path d="M4 4l16 16" />}
    </svg>
  );
}

export default function Login({
  onLogin = ({ email }) => console.log("Login:", email),
  onGoogleSignIn = () => console.log("Google sign-in"),
  error = "",
  forgotPasswordTo = "/forgot-password",
  registerTo = "/register",
}) {
  const id = useId();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState("");

  const message = error || localError;

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting) return;

    setSubmitting(true);
    setLocalError("");

    try {
      await onLogin({
        email: email.trim(),
        password,
      });
    } catch (err) {
      setLocalError(err?.message || "Could not sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-b from-[#D7EFFB] via-[#E9F7EF] to-white px-5 py-10 text-[#0A5C32]">
      {/* Soft top glow blending the logo's biotech cyan (#008ED6) and lime (#68C143) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-105 w-210 -translate-x-1/2 rounded-full bg-linear-to-r from-[#008ED6]/15 via-[#68C143]/12 to-[#00A651]/15 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-105">
        {/* Centered wordmark using the logo's warm charcoal (#4B4742) and leaf emerald (#00A651) */}
        <header className="mb-6 text-center">
          <h1 className="m-0 text-[32px] leading-tight font-bold tracking-[-0.04em] text-[#4B4742] sm:text-[40px]">
            ABTLab
            <span className="text-[#00A651]">Reserve</span>
          </h1>
        </header>

        {/* Login card with all-green typography inside */}
        <section
          aria-labelledby={`${id}-login-heading`}
          className="rounded-3xl border border-white/95 bg-linear-to-b from-[#E5F4FC] via-[#F4FBF7] to-white p-7 text-[#0A5C32] shadow-[0_20px_50px_rgba(0,142,214,0.10)] backdrop-blur-sm sm:p-9"
        >
          <h2 id={`${id}-login-heading`} className="sr-only">
            Sign in
          </h2>

          <p className="mb-6 mt-0 text-center text-sm leading-5 text-[#2F6F4E]">
            Sign in to access laboratory calendar and manage your bookings.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor={`${id}-email`}
                className="text-xs font-semibold text-[#0A5C32]"
              >
                Email
              </label>

              <input
                id={`${id}-email`}
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@up.edu.ph"
                className={INPUT}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor={`${id}-password`}
                  className="text-xs font-semibold text-[#0A5C32]"
                >
                  Password
                </label>

                <Link
                  to={forgotPasswordTo}
                  className={
                    "text-xs font-semibold text-[#00A651] no-underline " +
                    "hover:text-[#008F46] hover:underline " +
                    FOCUS_RING
                  }
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="relative">
                <input
                  id={`${id}-password`}
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  className={`${INPUT} pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((shown) => !shown)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className={
                    "absolute right-1 top-1/2 flex h-10 w-10 " +
                    "-translate-y-1/2 cursor-pointer items-center " +
                    "justify-center rounded-lg border-0 bg-transparent " +
                    "text-[#2F6F4E] hover:bg-[#E6F6ED] hover:text-[#00A651] " +
                    FOCUS_RING
                  }
                >
                  <EyeIcon off={showPassword} />
                </button>
              </div>
            </div>

            {message && (
              <p
                role="alert"
                className="m-0 rounded-xl border border-[#f3cdcd] bg-[#fff2f2] px-4 py-3 text-sm font-medium text-[#9c2626]"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className={
                "mt-1 h-12 w-full cursor-pointer rounded-xl border-0 " +
                "bg-[#00A651] text-base font-bold text-white " +
                "shadow-[0_6px_18px_rgba(0,166,81,0.24)] " +
                "transition-colors hover:bg-[#008F46] " +
                "disabled:cursor-not-allowed disabled:opacity-60 " +
                FOCUS_RING
              }
            >
              {submitting ? "Signing in…" : "Login"}
            </button>
          </form>

          <div
            aria-hidden="true"
            className="my-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-wide text-[#4D8568]"
          >
            <span className="h-px flex-1 bg-[#CFE6DA]" />
            <span>Or continue with Google account</span>
            <span className="h-px flex-1 bg-[#CFE6DA]" />
          </div>

          <button
            type="button"
            onClick={onGoogleSignIn}
            className={
              "flex h-12 w-full cursor-pointer items-center justify-center " +
              "gap-3 rounded-xl border border-[#C7E3D4] bg-white " +
              "text-sm font-semibold text-[#0A5C32] transition-colors " +
              "hover:border-[#00A651]/50 hover:bg-[#F2FBF6] " +
              FOCUS_RING
            }
          >
            <GoogleIcon />
            Sign in with Google
          </button>

          <p className="mb-0 mt-6 text-center text-xs text-[#2F6F4E]">
            Don&rsquo;t have an account?{" "}
            <Link
              to={registerTo}
              className={
                "font-bold text-[#00A651] no-underline hover:text-[#008F46] hover:underline " +
                FOCUS_RING
              }
            >
              Register
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}