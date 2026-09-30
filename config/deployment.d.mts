export const DEFAULT_SITE_URL: string;
export function deploymentConfig(env?: Record<string, string | undefined>): {
  url: string;
  environment: string;
  indexable: boolean;
  analytics: boolean;
  googleVerification: string | undefined;
};
