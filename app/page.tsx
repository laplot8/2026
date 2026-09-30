import { TimeProvider } from "@/components/experience/TimeProvider";
import { PrivateChapter } from "@/components/experience/PrivateChapter";
import { MotionProvider } from "@/components/experience/MotionProvider";
import { StoryNavigation } from "@/components/experience/StoryNavigation";
import { SceneObserver } from "@/components/experience/SceneObserver";
import "@/styles/cinema.css";
import "@/styles/moments.css";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { Story } from "@/components/sections/Story";
import { pageMetadata, site } from "@/lib/site";
export const metadata = pageMetadata(site.title, site.description, "/");
export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: `${site.url}/`, name: site.name, inLanguage: "en" },
      { "@type": "WebPage", "@id": `${site.url}/#webpage`, url: `${site.url}/`, name: site.title, description: site.description, isPartOf: { "@id": `${site.url}/#website` }, mainEntity: { "@id": `${site.url}/#kiran-ali` }, inLanguage: "en" },
      { "@type": "Person", "@id": `${site.url}/#kiran-ali`, name: "Kiran Ali", description: "The subject of this dedicated creative page, celebrating kindness, grace, ambition, and warmth." },
    ],
  };
  return <>
    <MotionProvider><TimeProvider><main id="main-content"><CountdownSection /><Story /><PrivateChapter /></main><StoryNavigation /><SceneObserver /></TimeProvider></MotionProvider>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
  </>;
}
