import { LegalPage } from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Site notice", "For Kiran is a dedicated creative page about Kiran Ali. THIRTEEN is its creative concept.", "/site-notice");
export default function Page() { return <LegalPage title="Site notice" intro="For Kiran is a dedicated creative page about Kiran Ali. THIRTEEN is its creative concept.">
<section><h2>A creative dedication</h2><p>This website is an editorial creative dedication celebrating Kiran Ali, Her kindness, grace, warmth, and strength.</p><p>It is not an official biography and does not imply that Kiran authored, owns, or professionally endorses this website.</p></section>
<section><h2>Facts and creative imagery</h2><p>The name, birth date, and personality attributes were provided for this dedication. Personality descriptions and poetic expressions reflect affectionate editorial appreciation.</p><p>Calendar and astronomical notes are documented on the <a href="/sources">sources page</a>. References to celestial themes, midnight, and December skies serve as symbolic art direction.</p></section>
<section><h2>Privacy & respect</h2><p>This site respects privacy and does not publish contact details, location data, family information, or private photographs. All pronouns referring to Her (Her, She, You) are capitalized throughout the project as a mark of honor and respect.</p></section>
</LegalPage>; }
