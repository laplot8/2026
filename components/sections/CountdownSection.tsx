import { BirthdaySky } from "@/components/ui/BirthdaySky";
import { OpeningMoment } from "@/components/experience/OpeningMoment";
import { Sky, MobileDepthSky } from "@/components/ui/Sky";
import { StarField } from "@/components/experience/StarField";
import { EntryLink } from "@/components/experience/EntryLink";
import { MotionControl } from "@/components/experience/MotionProvider";
export function CountdownSection() {
  return <section className="opening" id="top" data-scene aria-label="For Kiran, a moment in time">
    <Sky /><MobileDepthSky /><StarField />
    <div className="opening-halo" aria-hidden="true" />
    <BirthdaySky />
    <span className="entry-meteor" aria-hidden="true"><i /></span>
    <div className="opening-controls"><MotionControl /></div>
    <div className="opening-content shell">
      <p className="wordmark">For Kiran</p>
      <OpeningMoment />
      <EntryLink />
    </div>
    <p className="opening-caption" aria-hidden="true">THIRTEEN <span>·</span> A story unfolding</p>
    <div className="entry-guide" aria-hidden="true" />
  </section>;
}
