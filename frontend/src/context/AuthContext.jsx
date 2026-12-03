import { createContext, useContext, useEffect, useMemo, useState } from "react";
import * as api from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(() => !api.getToken());

  useEffect(() => {
    if (!api.getToken()) {
      setReady(true);
      return undefined;
    }

    let cancelled = false;
    api
      .getMe()
      .then((profile) => {
        if (!cancelled) setUser(profile);
      })
      .catch(() => {
        if (!cancelled) setUser(null);
      })
      .finally(() => {
        if (!cancelled) setReady(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onUnauthorized = () => setUser(null);
    const onStorage = (event) => {
      if (event.key === "bookworm.token" && !event.newValue) setUser(null);
    };

    window.addEventListener("bookworm:unauthorized", onUnauthorized);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("bookworm:unauthorized", onUnauthorized);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const value = useMemo(
    () => ({
      user,
      ready,
      isAuthenticated: Boolean(user),
      async signIn(email, password, remember = true) {
        const data = await api.login({ email, password });
        api.setToken(data.token, remember);
        setUser(data.user);
        return data.user;
      },
      async signUp({ name, email, password }) {
        const data = await api.register({ name, email, password });
        api.setToken(data.token, true);
        setUser(data.user);
        return data.user;
      },
      async signOut() {
        try {
          await api.logout();
        } catch {
          // An expired token is just as good as a deleted one.
        }
        api.clearToken();
        setUser(null);
      },
    }),
    [user, ready],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside <AuthProvider>.");
  }
  return context;
}
