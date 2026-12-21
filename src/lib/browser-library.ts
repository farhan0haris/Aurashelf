"use client";
import { useSyncExternalStore } from "react";
import type { ShelfItem, ItemInput, ShelfFilters } from "./items";
import { MOODS, GENRES, STATUSES } from "./constants";

const KEY = "aurashelf.library.v1";
const EMPTY: ShelfItem[] = [];
let cachedRaw: string | null = null;
let cachedItems = EMPTY;
const eventName = "aurashelf:changed";
export function snapshot(): ShelfItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw !== cachedRaw) {
      const value: unknown = raw ? JSON.parse(raw) : [];
      cachedItems = Array.isArray(value) ? value.filter(isItem) : EMPTY;
      cachedRaw = raw;
    }
    return cachedItems;
  } catch { return EMPTY; }
}
function isItem(value: unknown): value is ShelfItem {
  if (!value || typeof value !== "object") return false;
  const i = value as ShelfItem;
  return Number.isSafeInteger(i.id) && i.id > 0 && typeof i.title === "string" && i.title.trim().length>0 && i.title.length<=200 &&
    (i.type === "book" || i.type === "movie") &&
    STATUSES.some(s=>s.value===i.status) && typeof i.favorite === "boolean" &&
    typeof i.createdAt === "string" && Number.isFinite(Date.parse(i.createdAt)) && typeof i.updatedAt === "string" && Number.isFinite(Date.parse(i.updatedAt)) &&
    (i.rating===null || (Number.isInteger(i.rating) && i.rating>=1 && i.rating<=5)) &&
    (i.mood===null || MOODS.some(m=>m.value===i.mood)) &&
    (i.genre===null || GENRES.some(g=>g===i.genre)) &&
    (i.notes===null || (typeof i.notes==="string" && i.notes.length<=4000)) &&
    (i.coverUrl===null || (typeof i.coverUrl==="string" && /^(https?:\/\/|data:image\/(?:jpeg|png|webp|gif|avif);base64,)/i.test(i.coverUrl)));
}
function subscribe(cb:()=>void) {
  window.addEventListener("storage",cb);window.addEventListener(eventName,cb);
  return ()=>{window.removeEventListener("storage",cb);window.removeEventListener(eventName,cb);};
}
const readySnapshot=()=>true;
const serverReady=()=>false;
export function useLibrary() {
  const items=useSyncExternalStore(subscribe,snapshot,()=>EMPTY);
  const ready=useSyncExternalStore(subscribe,readySnapshot,serverReady);
  return {items,ready};
}
function readForWrite():ShelfItem[]{
  const raw=localStorage.getItem(KEY);
  if(raw===null)return [];
  const value:unknown=JSON.parse(raw);
  if(!Array.isArray(value)||!value.every(isItem)||new Set(value.map(i=>i.id)).size!==value.length)throw new Error("Library data is invalid. Restore a valid backup before making changes.");
  return value;
}
function write(items: ShelfItem[]) {
  try {localStorage.setItem(KEY,JSON.stringify(items));}
  catch {throw new Error("Unable to save. Browser storage may be full or disabled. Export your library before clearing space.");}
  window.dispatchEvent(new Event(eventName));
}
export function saveItem(input:ItemInput,id?:number):ShelfItem {
  const items=readForWrite();
  const existing=id===undefined?undefined:items.find(i=>i.id===id);
  if(id!==undefined&&!existing)throw new Error("Story not found.");
  const now=new Date().toISOString();
  const item:ShelfItem={...input,id:existing?.id??items.reduce((max,i)=>Math.max(max,i.id),0)+1,favorite:!!input.favorite,createdAt:existing?.createdAt??now,updatedAt:now};
  if(!isItem(item))throw new Error("Invalid story.");
  write(existing?items.map(i=>i.id===id?item:i):[item,...items]);return item;
}
export function removeItem(id:number){write(readForWrite().filter(i=>i.id!==id));}
export function favoriteItem(id:number){write(readForWrite().map(i=>i.id===id?{...i,favorite:!i.favorite,updatedAt:new Date().toISOString()}:i));}
export function filterItems(items:ShelfItem[],f:ShelfFilters={}){
  const q=f.q?.trim().toLowerCase();
  const rating=Number(f.rating);
  return items.filter(i=>(!q||(i.title+" "+(i.notes??"")).toLowerCase().includes(q))&&(!f.type||i.type===f.type)&&(!f.genre||i.genre===f.genre)&&(!f.mood||i.mood===f.mood)&&(!f.status||i.status===f.status)&&(!(Number.isInteger(rating)&&rating>=1&&rating<=5)||(i.rating??0)>=rating)&&(f.favorite!=="1"||i.favorite)).sort((a,b)=>f.sort==="title"?a.title.localeCompare(b.title):f.sort==="rating"?(b.rating??0)-(a.rating??0)||a.title.localeCompare(b.title):f.sort==="oldest"?a.createdAt.localeCompare(b.createdAt)||a.id-b.id:b.createdAt.localeCompare(a.createdAt)||b.id-a.id);
}
export function exportLibrary(){
  const url=URL.createObjectURL(new Blob([JSON.stringify({version:1,items:snapshot()},null,2)],{type:"application/json"}));
  const a=document.createElement("a");a.href=url;a.download="aurashelf-backup.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export async function importLibrary(file:File){
  if(file.size>10*1024*1024)throw new Error("Backup is larger than 10 MB.");
  let data:unknown;try{data=JSON.parse(await file.text());}catch{throw new Error("Backup is not valid JSON.");}
  const items=Array.isArray(data)?data:(data && typeof data==="object" && (data as {version?:unknown}).version===1 ? (data as {items?:unknown}).items:undefined);
  if(!Array.isArray(items)||!items.every(isItem)||new Set(items.map(i=>i.id)).size!==items.length)throw new Error("Invalid AuraShelf backup.");
  write(items);
}
export async function readCover(file:File):Promise<string>{
  if(!["image/jpeg","image/png","image/webp","image/gif","image/avif"].includes(file.type)||file.size>5*1024*1024)throw new Error("Choose a supported image under 5 MB.");
  const url=URL.createObjectURL(file);
  try {
    const image=new Image();image.src=url;await image.decode();
    const scale=Math.min(1,640/Math.max(image.width,image.height));
    const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
    const ctx=canvas.getContext("2d");if(!ctx)throw new Error("Image processing unavailable.");
    ctx.drawImage(image,0,0,canvas.width,canvas.height);return canvas.toDataURL("image/webp",.78);
  } finally {URL.revokeObjectURL(url);}
}
