import { deployment } from "@/lib/site";
// Inventory follows the same server-side flag as the analytics component.
export const storageCategories = [
  { name: "Strictly Necessary", purpose: "Essential site delivery.", status: "No application cookies or persistent browser storage are set." },
  { name: "Functional", purpose: "Temporary UI interaction memory.", status: "Countdown, motion, and orb controls use temporary page memory only." },
  { name: "Analytics", purpose: "Aggregated page-view statistics, not performance monitoring.", status: deployment.analytics ? "Vercel Web Analytics is enabled on this production build without tracking cookies." : "Analytics is disabled on this build." },
  { name: "Marketing", purpose: "Advertising or cross-site tracking.", status: "Unused. No advertising or cross-site tracking." },
] as const;
