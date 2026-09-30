export type VerifiedWeather = {
  date: "2009-12-13";
  description: string;
  temperatureC?: number;
  // Distinguish daily mean/high/low from a timed observation.
  measurement: string;
  sourceUrl: `https://${string}`;
  sourceName: string;
  verifiedOn: string;
};
// No location is known. Never infer a birthplace or request visitor geolocation.
export const historicalWeather: VerifiedWeather | null = null;
