import type { Metadata } from "next";
import Link from "next/link";
import { MOODS } from "@/lib/constants";
import { LotusArt } from "@/components/lotus-art";

export const metadata: Metadata = { title: "A home for every feeling", description: "A personal library for books and films, organized by how they make you feel." };
const moodDescriptions = ["A little stillness","A brighter day","Something tender","Into the shadows","Feel it deeply","A rush of energy","A fresh perspective","Beyond the familiar"];
export default function HomePage() {
  return <div className="lotus-home">
    <section className="lotus-hero">
      <div className="lotus-hero-top"><span>THE PERSONAL CULTURE JOURNAL</span><span>BOOKS / FILMS / FEELINGS</span></div>
      <div className="lotus-hero-copy"><span className="lotus-kicker">A COLLECTION OF WHAT MOVES YOU</span><h1>A place for<br/>every <em>feeling.</em></h1><p>Some stories stay with us. Give the books and films you love a home shaped by the way they make you feel.</p><div className="lotus-actions"><Link className="lotus-button" href="/shelf">Wander through your shelf <span>↗</span></Link><Link className="lotus-text-link" href="/shelf/new">Plant a new story +</Link></div></div>
      <LotusArt/>
      <div className="lotus-hero-bottom"><span>01 / THE ART OF COLLECTING</span><span>KEEP WHAT RESONATES.</span></div>
    </section>
    <section className="lotus-mood-section"><header className="lotus-section-heading"><span className="lotus-kicker">01 / THE MOOD GARDEN</span><h2>What are you<br/><em>feeling today?</em></h2><p>Choose a feeling and rediscover the stories already on your shelf.</p></header><div className="lotus-mood-grid">{MOODS.map((m,i)=><Link key={m.value} href={"/discover?mood="+m.value} className={"lotus-mood-tile mood-"+m.value}><span className="lotus-mood-num">0{i+1} /</span><span className="lotus-mood-symbol" aria-hidden="true">{m.emoji}</span><h3>{m.label}</h3><p>{moodDescriptions[i]}</p><span className="lotus-mood-arrow">↗</span></Link>)}</div></section>
    <section className="lotus-journal-band"><div><span className="lotus-kicker">02 / YOUR OWN PACE</span><h2>Collect slowly.<br/><em>Remember deeply.</em></h2><Link href="/dashboard" className="lotus-button">Open your journal ↗</Link></div><div className="lotus-chapters">{[["01","Collect","Save a book or film with its cover and mood."],["02","Reflect","Give it stars and leave a note for your future self."],["03","Rediscover","Return to your collection when a feeling calls."]].map(([n,t,d])=><article key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></article>)}</div></section>
    <section className="lotus-end"><span className="lotus-kicker">THE NEXT STORY IS YOURS.</span><h2>Make room for <em>wonder.</em></h2><Link className="lotus-button" href="/shelf/new">Add a story +</Link></section>
  </div>;
}
