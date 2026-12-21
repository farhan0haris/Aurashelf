import Link from "next/link";
import { MOODS } from "@/lib/constants";

const descriptions=["A little stillness","A brighter day","Something tender","Into the shadows","Feel it deeply","A rush of energy","A fresh perspective","Beyond the familiar"];
const symbols=["❧","☼","♡","☾","≈","✷","✳","◇"];
export function MoodRiver({selected,type}:{selected?:string;type?:string}){
 return <div className="mood-river" aria-label="Choose a mood">{MOODS.map((m,i)=>{
  const p=new URLSearchParams({mood:m.value});if(type)p.set("type",type);
  return <Link key={m.value} href={"/discover?"+p.toString()} className={"river-mood river-mood-"+i} aria-current={selected===m.value?"page":undefined}>
   <span className="river-symbol" aria-hidden="true">{symbols[i]}</span><span className="river-words"><span className="river-index">0{i+1} /</span><strong>{m.label}</strong><small>{descriptions[i]}</small></span><span className="river-arrow" aria-hidden="true">{selected===m.value?"✓":"↗"}</span>
  </Link>;
 })}</div>;
}
