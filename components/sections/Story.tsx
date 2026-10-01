import { PersonalityOrb } from "@/components/experience/PersonalityOrb";
import { Constellation } from "@/components/experience/Constellation";
import { Crescent, OrbitLines } from "@/components/ui/Celestial";
import { Sky } from "@/components/ui/Sky";
import Link from "next/link";
import { WeatherNote } from "@/components/sections/WeatherNote";
import { historicalWeather } from "@/lib/weather";
const qualities = [
  ["Kindness", "Care in the small things. A gentle instinct to make room for others."],
  ["Grace", "An ease that never asks for attention. Quiet, warm, and entirely Her own."],
  ["Ambition", "Dreams with direction. The determination to keep moving towards what matters."],
  ["Strength", "Softness with a steady centre. The courage to remain kind while growing stronger."],
];
export function Story() {
  return <>
    <section id="beginning" className="chapter beginning" aria-labelledby="beginning-title" tabIndex={-1}>
      <div className="shell editorial-grid"><div className="beginning-heading"><p className="chapter-label">01 / The beginning</p><span className="beginning-mark" aria-hidden="true">13</span></div><div className="prose">
        <h2 id="beginning-title">A date. A beginning.</h2>
        <p>Some dates pass quietly.<br />Others stay with us.</p>
        <p className="date-line"><span>Sunday</span><time dateTime="2009-12-13">13 December <span>2009</span></time></p>
        <p>Kiran Ali was born on 13 December 2009.</p>
      </div></div>
    </section>
    <section id="december-sky" className="chapter december" data-scene aria-labelledby="sky-title">
      <Sky /><span className="section-meteor" aria-hidden="true" /><div className="shell editorial-grid"><div><p className="chapter-label">02 / December sky</p><div className="moon-composition"><Crescent /><span className="moon-coordinate" aria-hidden="true">A December crescent</span></div></div><div className="prose">
        <h2 id="sky-title">A little darkness.<br />A little wonder.</h2>
        <p>That Sunday fell in the season of the Geminids, as Earth travelled through a trail of celestial debris. The Moon was a waning crescent, moving towards new.</p>
        <p className="poetic-line">And beneath that same December sky,<br />Kiran’s story had begun.</p>
        <p className="small muted">The sky is our setting; the night is our metaphor.</p>
        <Link className="text-link" href="/sources">Notes on the sky & sources <span aria-hidden="true">↗</span></Link>
        <WeatherNote weather={historicalWeather} />
      </div></div>
    </section>
    <section id="in-her-own-way" className="chapter royal-essence" aria-labelledby="royal-title">
      <div className="shell">
        <div className="royal-header">
          <p className="chapter-label">03 / In Her own way</p>
          <h2 id="royal-title">Princess. Queen. Goddess.</h2>
          <p className="royal-lead">
            Three poetic ways to describe Her: graceful in Her presence, quietly confident, and warm without losing Her strength.
          </p>
        </div>
        <div className="royal-grid">
          <article className="royal-card liquid-glass">
            <span className="royal-number" aria-hidden="true">01</span>
            <h3>She’s Home</h3>
            <p>A place of quiet peace, warmth, and belonging, where hearts find rest.</p>
          </article>
          <article className="royal-card liquid-glass">
            <span className="royal-number" aria-hidden="true">02</span>
            <h3>She’s a Good Girl</h3>
            <p>Pure-hearted, gentle, and true in everything She does, a rare and beautiful soul.</p>
          </article>
          <article className="royal-card liquid-glass">
            <span className="royal-number" aria-hidden="true">03</span>
            <h3>She’s the Best</h3>
            <p>Beyond compare and deeply cherished, held in highest esteem and affection.</p>
          </article>
        </div>
      </div>
    </section>
    <section id="kiran" className="chapter reveal-section" data-scene aria-labelledby="kiran-title">
      <div className="reveal-refraction" aria-hidden="true" /><div className="shell"><p className="chapter-label">04 / The light in the story</p><h1 id="kiran-title">Kiran Ali</h1>
        <span className="reveal-detail" aria-hidden="true" /><p className="traits">Kind. Ambitious. Graceful. Warm.</p>
        <div className="reveal-introduction">
          <h2>Who is Kiran Ali?</h2>
          <p className="reveal-copy">Kiran Ali is the person at the heart of For Kiran, a creative dedication to Her kindness, ambition, grace and warmth. Caring and quietly confident, She brings a gentle spirit and determination to the person She is becoming.</p>
        </div>
      </div>
    </section>
    <section id="essence" className="chapter essence" aria-labelledby="essence-title">
      <div className="shell">
        <div className="essence-heading"><p className="chapter-label">05 / Her essence</p><h2 id="essence-title">Gentle, and determined.</h2></div>
        <PersonalityOrb>{qualities.map(([title, copy], i) => <article id={`quality-${i}`} key={title}><span aria-hidden="true">0{i + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</PersonalityOrb>
      </div>
    </section>
    <section id="harder-to-describe" className="chapter indescribable" data-scene aria-labelledby="describe-title">
      <div className="glass-wave" aria-hidden="true" /><div className="shell narrow"><p className="chapter-label">06 / Beyond words</p><h2 id="describe-title">Some things are<br />harder to describe.</h2>
        <p className="poetic-line">The calmness in Her eyes.<br />The warmth in Her smile.<br />The kindness behind both.</p>
        <p className="poetic-insight">Some qualities are noticed by the world;<br />the finest are felt deeply by the heart.</p>
      </div>
    </section>
    <div className="dawn-bridge" aria-hidden="true" data-scene />
    <section id="dreamer" className="chapter dreamer" data-scene aria-labelledby="dreamer-title">
      <div className="shell editorial-grid"><p className="chapter-label">07 / The dreamer</p><div className="prose">
        <OrbitLines /><h2 id="dreamer-title">So much of Her story<br />lies ahead.</h2>
        <p>There are goals to grow towards, dreams to give shape to, and chapters that belong only to Her.</p>
        <p>May the future leave room for all of them.</p>
        <p>May life give Her enough space, time, and freedom to become everything She wants to be.</p>
        <p className="prayer-line">May Allah Almighty keep Her happy, protected, and blessed always.</p>
      </div></div>
      <Constellation />
    </section>
    <section id="finale" className="chapter finale" data-scene aria-labelledby="finale-title">
      <Sky /><Crescent id="finale-moon" /><span className="section-meteor" aria-hidden="true" /><div className="shell narrow"><p className="wordmark">For Kiran</p><span className="finale-star" aria-hidden="true">✧</span>
        <h2 id="finale-title">This Is Only<br />the Beginning.</h2><p>Some stories deserve more than one page.</p>
      </div>
    </section>
  </>;
}
