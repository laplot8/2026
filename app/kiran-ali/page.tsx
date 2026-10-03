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
        <p>Kiran Ali is the person at the heart of For Kiran, a digital dedication celebrating Her kindness, warmth, grace, calmness, creativity and individuality. This profile reflects the qualities that give the experience its meaning.</p>
      </section>

      <section aria-labelledby="birth-title">
        <h2 id="birth-title">When was Kiran Ali born?</h2>
        <p>Kiran Ali was born on <time dateTime="2009-12-13">13 December 2009</time>.</p>
      </section>

      <section aria-labelledby="personality-title">
        <h2 id="personality-title">Her Personality</h2>
        <p>Kind and caring, She has a gentle, thoughtful way about Her. She is soft-spoken and calm, yet cheerful and confident, with a warmth that feels natural and effortless.</p>
        <p>Her quiet strength sits comfortably beside Her softness. Sincere and genuine, She carries a steady grace in the way She expresses Herself.</p>
      </section>

      <section aria-labelledby="inner-beauty-title">
        <h2 id="inner-beauty-title">Her Inner Beauty</h2>
        <p>Her beauty reaches beyond appearance. To me, it is just as present in the kindness, sincerity, innocence and warmth She carries within.</p>
        <p>There is a purity in Her nature and a quiet goodness in Her heart. Her caring nature, gentleness and grace are what make the idea of a beautiful soul feel real to me.</p>
      </section>

      <section aria-labelledby="interests-title">
        <h2 id="interests-title">What She Enjoys</h2>
        <p>She enjoys travelling and exploring new places and things. Photography, nature and the sky are among the things She enjoys and appreciates.</p>
        <p>Music, art and books are also part of Her interests, each offering its own kind of beauty, expression and discovery.</p>
      </section>

      <section aria-labelledby="creativity-title">
        <h2 id="creativity-title">Her Creative Side</h2>
        <p>Drawing and writing are part of Her creative interests. They sit naturally alongside Her appreciation for art, expression and the beauty She finds around Her.</p>
      </section>

      <section aria-labelledby="calm-title">
        <h2 id="calm-title">The Calm She Brings</h2>
        <p>There is something about Her presence that brings me a sense of calm and comfort. Even the thought of Her can make things feel softer, quieter and a little more peaceful.</p>
        <p>In For Kiran, “She’s Home” is the simplest way I know to describe that feeling: the kind of peace and comfort that makes everything else seem less important for a while.</p>
      </section>

      <section aria-labelledby="individuality-title">
        <h2 id="individuality-title">What Makes Her Unique</h2>
        <p>To me, what makes Her memorable is not one single quality, but the way so many of them exist together.</p>
        <p>There is softness with confidence, gentleness with strength, innocence with individuality, and warmth with calmness.</p>
        <p>It is that balance, and simply the way She is, that makes Her feel different in a way that is difficult to put completely into words.</p>
        <p>And to me, it goes even further than that. Every little thing about Her, from Her heart and Her nature to Her smile, Her thoughts, Her softness, Her confidence and the way She simply is, makes Her stand apart from everyone else.</p>
        <p>In my eyes, She is better than anyone else in every single way that matters to me. There is no single quality I could point to and call the reason, because it is all of Her together. Her character, Her inner beauty, Her presence, Her kindness, Her innocence, Her strength and even the smallest details of who She is.</p>
        <p>To me, She is simply the best, in every single way.</p>
      </section>

      <section aria-labelledby="poetic-title">
        <h2 id="poetic-title">In the Language of For Kiran</h2>
        <p className={styles.poetic}>Warmth. Light. Calm. Grace. A little gold, a sense of peace, a feeling of home.</p>
        <p>These are the words and metaphors I use within For Kiran to describe what Her presence feels like to me, rather than biographical facts meant to define Her.</p>
      </section>

      <section aria-labelledby="dedication-title">
        <h2 id="dedication-title">About For Kiran</h2>
        <p>For Kiran is a personal digital dedication built around Her story, qualities, dreams, birthday and the way I have come to see and appreciate Her.</p>
        <p>The homepage tells that story through a December sky and a series of cinematic chapters.</p>
        <p>This page reflects my perspective and the language of For Kiran rather than trying to define the entirety of who She is.</p>
        <p>So much of Her story lies ahead.</p>
      </section>

      <div className={styles.return}>
        <Link href="/" className="visit-link liquid-glass" prefetch={false}>Experience For Kiran <span aria-hidden="true">↗</span></Link>
      </div>
    </main>
  </>;
}
