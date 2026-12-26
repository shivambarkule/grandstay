import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export interface AuthUser {
  name: string;
  email: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  authError: string | null;
  signIn: (user: AuthUser) => string | null;
  signOut: () => string | null;
}

const SESSION_KEY = "grandstay.demo-session.v1";
const AuthContext = createContext<AuthContextValue | null>(null);

function isAuthUser(value: unknown): value is AuthUser {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return typeof record.name === "string" && typeof record.email === "string";
}

function readSession(): { user: AuthUser | null; error: string | null } {
  try {
    const stored = window.sessionStorage.getItem(SESSION_KEY);
    if (!stored) return { user: null, error: null };
    const parsed: unknown = JSON.parse(stored);
    if (!isAuthUser(parsed)) {
      return { user: null, error: "Your demo sign-in could not be read. Please sign in again." };
    }
    return { user: parsed, error: null };
  } catch {
    return { user: null, error: "Browser session storage is unavailable. Sign-in cannot be remembered in this tab." };
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const initialSession = useMemo(readSession, []);
  const [user, setUser] = useState<AuthUser | null>(initialSession.user);
  const [authError, setAuthError] = useState<string | null>(initialSession.error);

  function signIn(nextUser: AuthUser): string | null {
    try {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextUser));
      setUser(nextUser);
      setAuthError(null);
      return null;
    } catch {
      const error = "Could not save your demo sign-in in this browser session.";
      setAuthError(error);
      return error;
    }
  }

  function signOut(): string | null {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
      setUser(null);
      setAuthError(null);
      return null;
    } catch {
      const error = "Could not clear the demo sign-in from this browser session.";
      setAuthError(error);
      return error;
    }
  }

  return (
    <AuthContext.Provider value={{ user, authError, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}
