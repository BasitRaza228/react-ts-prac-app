export function getApiBaseUrl() {
  // CRA: REACT_APP_API_URL, Vite: VITE_API_URL, Next: NEXT_PUBLIC_API_URL
  return (
    (typeof process !== "undefined" && process.env.REACT_APP_API_URL) ||
    (typeof import.meta !== "undefined" && (import.meta as any)?.env?.VITE_API_URL) ||
    (typeof process !== "undefined" && process.env.NEXT_PUBLIC_API_URL) ||
    "http://localhost:4000"
  );
}