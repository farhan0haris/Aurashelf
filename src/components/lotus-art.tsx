import type { CSSProperties } from "react";

const books = [
  { title: "Still waters", color: "#839958", x: "-100px", y: "12px", r: "-19deg" },
  { title: "After dusk", color: "#105666", x: "8px", y: "-27px", r: "8deg" },
  { title: "Soft places", color: "#D3968C", x: "107px", y: "28px", r: "21deg" },
];
export function LotusArt() {
  return <div className="lotus-art" aria-hidden="true">
    <div className="pond-ripple ripple-one"/><div className="pond-ripple ripple-two"/><div className="pond-ripple ripple-three"/>
    <div className="pond-leaf leaf-one"/><div className="pond-leaf leaf-two"/><div className="pond-leaf leaf-three"/>
    <div className="lotus-film"><i/><i/><i/><i/><i/><i/></div>
    <div className="lotus-stage">{books.map(b=><div key={b.title} className="lotus-book" style={{"--book-color":b.color,"--x":b.x,"--y":b.y,"--r":b.r} as CSSProperties}><div className="lotus-book-pages"/><div className="lotus-book-front"><span>THE AURA COLLECTION</span><div className="lotus-book-emblem">✳</div><strong>{b.title}</strong><small>VOL. 01 / STORIES</small></div></div>)}</div>
    <div className="pond-flower">{Array.from({length:8},(_,i)=><i key={i} style={{"--petal-angle":i*45+"deg"} as CSSProperties}/>)}</div>
    <span className="pond-caption">FIG. 01 — A SHELF OF FEELINGS</span>
  </div>;
}
