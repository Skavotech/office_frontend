const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const localApiUrl = import.meta.env.VITE_API_URL_LOCAL?.trim();
const lanApiUrl = import.meta.env.VITE_API_URL_LAN?.trim();
const isLocalHost = ["localhost", "127.0.0.1", "::1"].includes(
  window.location.hostname
);
const hostSpecificApiUrl = isLocalHost ? localApiUrl : lanApiUrl;

const resolveLocalApiUrl = (configuredUrl) => {
  if (!configuredUrl) {
    return `http://${window.location.hostname}:5000/api`;
  }

  const authority = configuredUrl
    .trim()
    .replace(/^https?:\/\//i, "")
    .split(/[/?#]/, 1)[0];
  const hostname = authority.startsWith("[")
    ? authority.match(/^\[([^\]]+)\]/)?.[1]
    : authority.split(":")[0];
  const safeHostname = hostname || window.location.hostname;
  const protocol = configuredUrl.trim().toLowerCase().startsWith("https://")
    ? "https:"
    : "http:";

  try {
    new URL(`${protocol}//${safeHostname}`);
  } catch {
    return `http://${window.location.hostname}:5000/api`;
  }

  return `${protocol}//${safeHostname}:5000/api`;
};

if (!configuredApiUrl && !hostSpecificApiUrl && !import.meta.env.DEV) {
  throw new Error("VITE_API_URL must be configured for production.");
}

const normalizeApiUrl = (url) => {
  const normalizedUrl = url.replace(/\/+$/, "");
  return /\/api$/i.test(normalizedUrl) ? normalizedUrl : `${normalizedUrl}/api`;
};

export const API_URL = hostSpecificApiUrl
  ? resolveLocalApiUrl(hostSpecificApiUrl)
  : configuredApiUrl
    ? normalizeApiUrl(configuredApiUrl)
    : resolveLocalApiUrl();