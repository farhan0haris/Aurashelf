"use client";
import Link from "next/link";
import { useLibrary, filterItems } from "@/lib/browser-library";
import { use } from "react";
import { LibraryLoading } from "@/components/library-loading";
import { MOODS } from "@/lib/constants";
import { ShelfCard } from "@/components/shelf-card";
import { EmptyState } from "@/components/empty-state";



export default function DiscoverPage({ searchParams }: {searchParams: Promise<{mood?:string;type?:string}>}) {
  const params=use(searchParams);
  const {items,ready}=useLibrary();
  const mood=MOODS.find(m=>m.value===params.mood);
  const type=params.type==="book"||params.type==="movie"?params.type:undefined;
  const candidates=filterItems(items,{mood:mood?.value,type,status:"want"}).sort((a,b)=>Number(b.favorite)-Number(a.favorite)||(b.rating??0)-(a.rating??0)||a.id-b.id);
  const link=(m?:string,t?:string)=>{const p=new URLSearchParams();if(m)p.set("mood",m);if(t)p.set("type",t);return "/discover"+(p.size?"?"+p.toString():"");};
  if(!ready)return <LibraryLoading/>;
  return <div className="flex flex-col gap-8">
    <header className="lotus-page-heading"><div><span className="lotus-kicker">05 / THE MOOD GARDEN</span><h1>Find your next feeling.</h1><p>Rediscover unread books and unwatched films already on your shelf. No external recommendation service needed.</p></div><Link className="lotus-button" href="/shelf">Your collection ↗</Link></header>
    <div className="lotus-mood-grid">{MOODS.map((m,i)=><Link key={m.value} href={link(m.value,type)} aria-current={mood?.value===m.value?"page":undefined} className="lotus-mood-tile"><span className="lotus-mood-num">0{i+1} /</span><span className="lotus-mood-symbol">{m.emoji}</span><h3>{m.label}</h3><span className="lotus-mood-arrow">{mood?.value===m.value?"✓":"↗"}</span></Link>)}</div>
    <div className="flex flex-wrap gap-2">{[{label:"All types",value:undefined},{label:"Books",value:"book"},{label:"Films",value:"movie"}].map(t=><Link key={t.label} href={link(mood?.value,t.value)} className={"border border-border px-3 py-2 text-sm "+(type===t.value?"bg-foreground text-background":"bg-card")}>{t.label}</Link>)}<Link href="/discover" className="lotus-text-link">Reset filters</Link></div>
    <div><h2 className="lotus-recent-title">{mood?mood.label+" stories":"Waiting for you"}</h2><p className="mt-2 text-sm text-muted">{candidates.length} matching stories · favorites and highly rated items first.</p></div>
    {candidates.length?<div className="lotus-shelf-grid">{candidates.slice(0,10).map(item=><ShelfCard key={item.id} item={item}/>)}</div>:<EmptyState title="Nothing waiting in this corner" description="Try another mood or add something new to your shelf." href="/shelf/new" actionLabel="Add a story"/>}
  </div>;
}
