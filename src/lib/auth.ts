const TOKEN_KEY = "token";
export const getToken = () =>
  typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;
export const setToken = (t: string) =>
  typeof window !== "undefined" && localStorage.setItem(TOKEN_KEY, t);
export const clearToken = () =>
  typeof window !== "undefined" && localStorage.removeItem(TOKEN_KEY);
