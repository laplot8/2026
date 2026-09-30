// The only application fallback origin. Custom domains override it through the environment.
export const DEFAULT_SITE_URL = "https://forkiran.vercel.app";

export function deploymentConfig(env = process.env) {
  const url = new URL(env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL);
  if (url.protocol !== "https:" || url.username || url.password || url.port || url.pathname !== "/" || url.search || url.hash ||
      !url.hostname.includes(".") || /^[\d.]+$/.test(url.hostname) || url.hostname.includes(":") ||
      /(^|\.)(localhost|local|internal|test|invalid|example)$/.test(url.hostname) || /(^|\.)example\.(com|org|net)$/.test(url.hostname)) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be a public HTTPS origin without credentials, port, path, query or fragment.");
  }
  // Vercel's trusted deployment environment takes precedence over local/CI simulation.
  if (env.VERCEL === "1" && !env.VERCEL_ENV) throw new Error("Vercel system environment is missing; enable automatic system environment variables.");
  const environment = env.VERCEL_ENV || env.SITE_ENV || "development";
  if (!["production", "preview", "development"].includes(environment)) throw new Error("Unknown deployment environment.");
  const indexable = environment === "production" && env.NODE_ENV !== "development";
  if (env.ENABLE_VERCEL_ANALYTICS && !["true", "false"].includes(env.ENABLE_VERCEL_ANALYTICS)) throw new Error("ENABLE_VERCEL_ANALYTICS must be true or false.");
  const verification = env.GOOGLE_SITE_VERIFICATION?.trim();
  if (verification && !/^[\w-]+$/.test(verification)) throw new Error("GOOGLE_SITE_VERIFICATION must contain only the verification value, not an HTML tag.");
  return {
    url: url.origin, environment, indexable,
    analytics: indexable && env.VERCEL_ENV === "production" && env.ENABLE_VERCEL_ANALYTICS === "true",
    googleVerification: indexable ? verification : undefined,
  };
}
