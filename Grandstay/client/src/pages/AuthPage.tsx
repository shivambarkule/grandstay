import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function getSafeReturnTo(value: string | null) {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/";
  return value;
}

interface AuthPageProps {
  mode: "login" | "register";
}

export default function AuthPage({ mode }: AuthPageProps) {
  const isRegister = mode === "register";
  const { user, authError, signIn } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const returnTo = getSafeReturnTo(searchParams.get("returnTo"));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  if (user) return <Navigate to={returnTo} replace />;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (isRegister && password !== confirmPassword) {
      setError("Those passwords don’t match. Give it another try.");
      return;
    }

    const result = signIn({ name: name.trim(), email: email.trim().toLowerCase() });
    if (result) {
      setError(result);
      return;
    }

    navigate(returnTo, { replace: true });
  }

  const loginUrl = `/login${searchParams.size ? `?${searchParams.toString()}` : ""}`;
  const registerUrl = `/register${searchParams.size ? `?${searchParams.toString()}` : ""}`;

  return (
    <div className={`auth-page ${isRegister ? "auth-page-register" : ""}`}>
      <section className="auth-visual">
        <img
          src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1600&q=85"
          alt=""
        />
        <div className="auth-visual-shade" />
        <Link className="auth-back-link" to="/"><ArrowLeft size={15} /> Back to Grandstay</Link>
        <div className="auth-visual-copy">
          <span className="auth-kicker"><i /> GRANDSTAY, YOUR WAY</span>
          <p>Come for the<br />place. Stay for<br /><em>the feeling.</em></p>
          <span>Thoughtfully found stays, and a little more room for you.</span>
        </div>
        <span className="auth-visual-caption">A little further from the everyday · Goa</span>
      </section>

      <section className="auth-form-side">
        <div className="auth-card">
          <Link className="wordmark auth-wordmark" to="/">grandstay<span className="wordmark-dot">.</span></Link>
          <p className="eyebrow">{isRegister ? "A lovely place to start" : "Your next story awaits"}</p>
          <h1>{isRegister ? "Make yourself at home." : "Welcome back."}</h1>
          <p className="auth-intro">
            {isRegister
              ? "Create your demo profile to keep your stays and little journeys together."
              : "Sign in to pick up where your next getaway left off."}
          </p>

          <form className="auth-form" onSubmit={submit}>
            <label>
              Your name
              <input
                autoComplete="name"
                name="name"
                placeholder="The name we should know you by"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </label>
            <label>
              Email address
              <input
                autoComplete="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>
            <label>
              Password
              <span className="auth-password-field">
                <input
                  autoComplete={isRegister ? "new-password" : "current-password"}
                  name="password"
                  type={showPassword ? "text" : "password"}
                  minLength={8}
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
                <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((shown) => !shown)}>
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
            </label>
            {isRegister && (
              <label>
                Confirm password
                <input
                  autoComplete="new-password"
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  minLength={8}
                  placeholder="Enter your password again"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                />
              </label>
            )}

            {(error || authError) && <p className="auth-error" role="alert">{error || authError}</p>}

            <button className="auth-submit btn btn-primary" type="submit">
              {isRegister ? "Create my profile" : "Sign in"} <ArrowRight size={16} />
            </button>
          </form>

          <p className="auth-switch">
            {isRegister ? "Already have a profile?" : "New to Grandstay?"}{" "}
            <Link to={isRegister ? loginUrl : registerUrl}>{isRegister ? "Sign in" : "Create an account"}</Link>
          </p>

          <p className="auth-demo-notice"><ShieldCheck size={15} /> Demo sign-in only. Passwords are never saved; real accounts need a secure server.</p>
        </div>
      </section>
    </div>
  );
}
