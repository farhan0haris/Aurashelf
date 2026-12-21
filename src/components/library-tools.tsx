"use client";
import {useRef,useState} from "react";
import {exportLibrary,importLibrary} from "@/lib/browser-library";
export function LibraryTools(){
 const input=useRef<HTMLInputElement>(null);const [message,setMessage]=useState("");
 return <section className="lotus-insight"><span className="lotus-kicker">03 / YOUR DATA</span><h2>Keep your collection.</h2><p className="text-sm text-muted mb-4">Your stories live in this browser, not on a server. Export a backup before switching devices or clearing site data.</p><div className="flex flex-wrap gap-3"><button className="lotus-button" onClick={exportLibrary}>Export JSON ↓</button><button className="lotus-secondary" onClick={()=>input.current?.click()}>Restore backup ↑</button></div><input ref={input} type="file" accept=".json,application/json" hidden onChange={async e=>{const file=e.target.files?.[0];e.target.value="";if(!file||!confirm("Replace this browser's collection with the backup? Export first to preserve existing stories."))return;try{await importLibrary(file);setMessage("Backup restored.");}catch(err){setMessage(err instanceof Error?err.message:"Import failed.");}}}/><p role="status" className="mt-3 text-sm">{message}</p></section>;
}
