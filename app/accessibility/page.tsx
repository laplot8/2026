import { LegalPage } from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Accessibility", "For Kiran is designed to be readable, navigable, and usable without relying on visual effects.", "/accessibility");
export default function Page() { return <LegalPage title="Accessibility" intro="For Kiran is designed to be fully readable, navigable, and accessible without relying on visual effects or complex interactions.">
<section><h2>Reading and navigation</h2><p>Semantic landmarks and headings give the story a clear reading order. A keyboard-visible skip link leads directly to main content. All chapters are available without JavaScript, hover states, or complex gestures.</p><p>Links and buttons have visible focus outlines. The chapter menu supports full keyboard navigation (including Escape to close). Controls provide touch targets of at least 44 CSS pixels. Text remains fully selectable and zoomable.</p></section>
<section><h2>Motion and countdown controls</h2><p>The site respects device reduced-motion preferences, turning off smooth scrolling and complex animations automatically. Autoplay audio and flashing images are completely avoided. Interactive controls allow manual motion toggling at any time.</p><p>Countdown readouts can be paused and resumed without affecting the schedule. State changes are announced politely to screen readers without continuous tick clutter.</p></section>
<section><h2>Typography & contrast</h2><p>Fluid typography reflows gracefully across screen sizes. High contrast is maintained across dark midnight backgrounds and warm ivory surfaces. Decorative graphic elements are hidden from screen readers.</p></section>
</LegalPage>; }
