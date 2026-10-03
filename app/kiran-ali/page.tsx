import Link from "next/link";
import { pageMetadata } from "@/lib/site";
import styles from "./profile.module.css";

export const metadata = pageMetadata(
  "Kiran Ali | About Her",
  "Learn about Kiran Ali, Her personality, inner beauty, interests, birthday, and the story behind For Kiran.",
  "/kiran-ali",
);

export default function KiranProfilePage() {
  return <>
    <header id="top" className="legal-header">
      <div className="shell"><Link href="/">← For Kiran</Link></div>
    </header>
    <main id="main-content" className={`legal shell narrow ${styles.profile}`}>
      <div className={styles.introduction}>
        <p className="chapter-label">For Kiran / About Her</p>
        <h1>Kiran Ali</h1>
        <p className="lede">A closer look at the person behind the dedication: Her character, the things She enjoys, and the warmth of Her presence.</p>
      </div>

      <section aria-labelledby="who-title">
        <h2 id="who-title">Who is Kiran Ali?</h2>
        <p>Kiran Ali is the person at the heart of For Kiran, a digital dedication celebrating Her kindness, warmth, grace, calmness, creativity and individuality. This profile introduces the qualities that give the experience its meaning.</p>
      </section>

      <section aria-labelledby="birth-title">
        <h2 id="birth-title">When was Kiran Ali born?</h2>
        <p>Kiran Ali was born on <time dateTime="2009-12-13">13 December 2009</time>.</p>
      </section>

      <section aria-labelledby="personality-title">
        <h2 id="personality-title">Her Personality</h2>
        <p>Kind and caring, She has a gentle, thoughtful way about Her. She is soft-spoken and calm, yet cheerful and confident, with a warmth that makes room for others.</p>
        <p>Her quiet strength sits comfortably beside Her softness. Sincere and genuine, She brings a steady grace to the way She expresses Herself.</p>
      </section>

      <section aria-labelledby="inner-beauty-title">
        <h2 id="inner-beauty-title">Her Inner Beauty</h2>
        <p>Her beauty reaches beyond appearance. It is in the kindness, sincerity, innocence and warmth She carries within: a purity of heart expressed through Her caring nature and gentle spirit.</p>
        <p>There is a quiet goodness in Her character. That combination of grace, tenderness and a good heart is what gives the idea of a beautiful soul its meaning here.</p>
      </section>

      <section aria-labelledby="interests-title">
        <h2 id="interests-title">What She Enjoys</h2>
        <p>She enjoys travelling and exploring new places and things. Photography, nature and the sky speak to Her curiosity and appreciation for the world around Her.</p>
        <p>Music, art and books are also among Her interests, offering different ways to enjoy beauty, expression and discovery.</p>
      </section>

      <section aria-labelledby="creativity-title">
        <h2 id="creativity-title">Her Creative Side</h2>
        <p>Drawing and writing are part of Her creative interests. They offer space for expression, alongside Her appreciation for art and the beauty She finds around Her.</p>
      </section>

      <section aria-labelledby="calm-title">
        <h2 id="calm-title">The Calm She Brings</h2>
        <p>Her presence has a way of making people feel calm, comfortable, welcomed and understood. There is warmth and happiness in that feeling, a sense of being at ease.</p>
        <p>In For Kiran, “She’s Home” gives that comfort a poetic name: the peace of a presence that makes a place feel a little more like home.</p>
      </section>

      <section aria-labelledby="individuality-title">
        <h2 id="individuality-title">What Makes Her Different</h2>
        <p>Her individuality lies in the balance of qualities She carries together: softness and confidence, gentleness and strength, innocence and a character that is Her own. Warmth and calmness are both part of what makes Her memorable.</p>
      </section>

      <section aria-labelledby="poetic-title">
        <h2 id="poetic-title">In the Language of For Kiran</h2>
        <p className={styles.poetic}>Warmth. Light. Calm. Grace. A little gold, a sense of peace, a feeling of home.</p>
        <p>These are poetic expressions within the dedication, ways of describing the feeling of Her presence rather than biographical facts.</p>
      </section>

      <section aria-labelledby="dedication-title">
        <h2 id="dedication-title">About For Kiran</h2>
        <p>For Kiran is a dedicated digital experience built around Her story, qualities, dreams, birthday and presence. The homepage tells that story through a December sky and a series of cinematic chapters.</p>
        <p>It is a creative dedication, not an official biography or a claim that Kiran authored or endorses the site. So much of Her story lies ahead.</p>
      </section>

      <div className={styles.return}>
        <Link href="/" className="visit-link liquid-glass" prefetch={false}>Experience For Kiran <span aria-hidden="true">↗</span></Link>
      </div>
    </main>
  </>;
}
