const API_BASE = import.meta.env.VITE_API_URL ?? "/api";
const TOKEN_KEY = "bookworm.token";

export class ApiError extends Error {
  constructor(message, { status = 0, data = null } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

export function getToken() {
  try {
    return (
      window.localStorage.getItem(TOKEN_KEY) ??
      window.sessionStorage.getItem(TOKEN_KEY)
    );
  } catch {
    return null;
  }
}

export function setToken(token, persist = true) {
  try {
    if (persist) {
      window.localStorage.setItem(TOKEN_KEY, token);
      window.sessionStorage.removeItem(TOKEN_KEY);
    } else {
      window.sessionStorage.setItem(TOKEN_KEY, token);
      window.localStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // Private browsing can block storage. The session still works in memory.
  }
}

export function clearToken() {
  try {
    window.localStorage.removeItem(TOKEN_KEY);
    window.sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    // Nothing to do.
  }
}

function firstError(data, fallback) {
  if (!data) return fallback;
  if (typeof data === "string") return data;
  if (data.detail) return data.detail;
  if (data.non_field_errors?.length) return data.non_field_errors[0];

  for (const value of Object.values(data)) {
    if (Array.isArray(value) && value.length) return String(value[0]);
    if (typeof value === "string") return value;
  }
  return fallback;
}

async function request(path, { method = "GET", body, auth = true } = {}) {
  const headers = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";

  const token = getToken();
  if (auth && token) headers.Authorization = `Token ${token}`;

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(
      "The library server is unreachable. Is Django running on port 8000?",
    );
  }

  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    if (response.status === 401 && token) {
      clearToken();
      window.dispatchEvent(new Event("bookworm:unauthorized"));
    }
    throw new ApiError(
      firstError(data, `Request failed with status ${response.status}.`),
      { status: response.status, data },
    );
  }

  return data;
}

function queryString(params = {}) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, value);
    }
  }
  const result = search.toString();
  return result ? `?${result}` : "";
}

/* ------------------------------------------------------------------ books */

export const listBooks = (params) => request(`/books/${queryString(params)}`);

export const getBook = (slug) =>
  request(`/books/${encodeURIComponent(slug)}/`);

export const borrowBook = (slug) =>
  request(`/books/${encodeURIComponent(slug)}/borrow/`, { method: "POST" });

export const returnBook = (slug) =>
  request(`/books/${encodeURIComponent(slug)}/return/`, { method: "POST" });

export const joinWaitlist = (slug) =>
  request(`/books/${encodeURIComponent(slug)}/waitlist/`, { method: "POST" });

export const leaveWaitlist = (slug) =>
  request(`/books/${encodeURIComponent(slug)}/waitlist/`, { method: "DELETE" });

/* ------------------------------------------------------------------- auth */

export const register = (payload) =>
  request("/accounts/register/", { method: "POST", body: payload, auth: false });

export const login = (payload) =>
  request("/accounts/login/", { method: "POST", body: payload, auth: false });

export const logout = () => request("/accounts/logout/", { method: "POST" });

export const getMe = () => request("/accounts/me/");

/* ------------------------------------------------------------------ loans */

export const listBorrows = (params) =>
  request(`/accounts/borrows/${queryString(params)}`);
