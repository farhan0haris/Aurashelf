"use client";
import Link from "next/link";
import { useLibrary, filterItems } from "@/lib/browser-library";
import { LibraryTools } from "@/components/library-tools";
import { LibraryLoading } from "@/components/library-loading";
import { MOODS } from "@/lib/constants";
import { ShelfCard } from "@/components/shelf-card";
import { EmptyState } from "@/components/empty-state";



export default function DashboardPage() {
  const {items,ready} = useLibrary();
  const total = items.length;
  const books = items.filter(i=>i.type==="book").length;
  const movies = total-books;
  const current = items.filter(i=>i.status==="current").length;
  const completed = items.filter(i=>i.status==="completed").length;
  const favorites = items.filter(i=>i.favorite).length;
  const rated = items.filter(i=>i.rating !== null);
  const average = rated.length ? (rated.reduce((sum,i)=>sum+(i.rating ?? 0),0)/rated.length).toFixed(1) : "—";
  const moodCounts = MOODS.map(m=>({...m,count:items.filter(i=>i.mood===m.value).length}));
  const recent = filterItems(items).slice(0,5);
  const progress = total ? Math.round(completed/total*100) : 0;
  const stats = [{label:"Stories collected",value:total,href:"/shelf"},{label:"Books",value:books,href:"/shelf?type=book"},{label:"Films",value:movies,href:"/shelf?type=movie"},{label:"In progress",value:current,href:"/shelf?status=current"},{label:"Completed",value:completed,href:"/shelf?status=completed"},{label:"Favorites",value:favorites,href:"/shelf?favorite=1"}];
  if (!ready) return <LibraryLoading/>;
  return <div className="flex flex-col gap-8">
    <header className="lotus-page-heading"><div><span className="lotus-kicker">01 / THE CULTURE JOURNAL</span><h1>A life in stories.</h1><p>A quiet record of the books and films that have found you.</p></div><Link href="/shelf/new" className="lotus-button">New story +</Link></header>
    <section className="journal-summary" aria-label="Library statistics"><Link href="/shelf" className="journal-total"><span className="lotus-kicker">THE COLLECTION / ALL STORIES</span><strong>{total}</strong><span>stories collected <span aria-hidden="true">↗</span></span></Link><div className="journal-index">{stats.slice(1).map(s=><Link key={s.label} href={s.href}><span>{s.label}</span><strong>{s.value}</strong><span aria-hidden="true">↗</span></Link>)}</div></section>
    <section className="lotus-insights" aria-label="Library insights">
      <div className="lotus-insight"><span className="lotus-kicker">01 / THE MOOD MAP</span><h2>Feelings collected.</h2>{moodCounts.map(m=><Link href={"/shelf?mood="+m.value} key={m.value} className="block"><div className="lotus-meter-label"><span>{m.emoji} {m.label}</span><span>{m.count}</span></div><div className="lotus-meter"><div style={{width:(total?m.count/total*100:0)+"%"}}/></div></Link>)}</div>
      <div className="lotus-insight"><span className="lotus-kicker">02 / READING & WATCHING</span><h2>At your own pace.</h2><div className="lotus-progress-ring" style={{background:"conic-gradient(var(--moss) "+progress+"%, var(--soft) 0)"}}><div><strong>{progress}%</strong><span>completed</span></div></div><div className="lotus-meter-label"><span>Average rating</span><strong>{average}{rated.length?" / 5":""}</strong></div><div className="lotus-meter-label mt-3"><span>Waiting for you</span><strong>{total-current-completed}</strong></div><Link href="/shelf?status=want" className="lotus-text-link mt-5 inline-block">Find your next story ↗</Link></div>
    </section>
    <section className="flex flex-col gap-5"><div className="flex flex-wrap items-end justify-between gap-3"><h2 className="lotus-recent-title">Recently collected.</h2><Link href="/shelf" className="lotus-text-link">The full collection ↗</Link></div>{recent.length?<div className="lotus-shelf-grid">{recent.map(item=><ShelfCard key={item.id} item={item}/>)}</div>:<EmptyState title="Your journal begins here" description="Add a book or film and watch your collection grow." href="/shelf/new" actionLabel="Add your first story"/>}</section>
    <LibraryTools/>
  </div>;
}
