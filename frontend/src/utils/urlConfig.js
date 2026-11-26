const normalizeUrl = (value) => value.replace(/\/+$/, "");

const isLocalhostHost = (host) => host === "localhost" || host === "127.0.0.1";

const RENDER_API_URL = "https://job-portal-talentbridge-pkm2.onrender.com/api";

export const getApiBaseUrl = () => {
  // 1. Pehle env var check karo — localhost pe bhi, production pe bhi.
  const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
  if (configuredApiUrl) {
    const normalized = normalizeUrl(configuredApiUrl);
    return normalized.endsWith("/api") ? normalized : `${normalized}/api`;
  }

  // 2. Local dev, bina env var ke -> local backend.
  if (
    typeof window !== "undefined" &&
    isLocalhostHost(window.location.hostname)
  ) {
    return "http://localhost:5000/api";
  }

  // 3. Production, bina env var ke -> Render backend.
  //    Kabhi window.location.origin pe fallback mat karo:
  //    Netlify/Vercel static hosting hai, /api/* pe index.html dega.
  if (typeof window !== "undefined") {
    return RENDER_API_URL;
  }

  return "http://localhost:5000/api";
};

export const getSocketBaseUrl = () => {
  const configuredSocketUrl = import.meta.env.VITE_SOCKET_URL?.trim();
  if (configuredSocketUrl) {
    return normalizeUrl(configuredSocketUrl).replace(/\/api$/, "");
  }
  return getApiBaseUrl().replace(/\/api$/, "");
};
