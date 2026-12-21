"use client";
import {useState} from "react";
import {favoriteItem} from "@/lib/browser-library";
export function FavoriteButton({id,favorite}:{id:number;favorite:boolean}){
 const [error,setError]=useState("");
 return <div><button type="button" className="lotus-secondary" aria-pressed={favorite} onClick={()=>{try{favoriteItem(id);setError("");}catch(e){setError(e instanceof Error?e.message:"Unable to save.");}}}>{favorite?"♥ Favorited":"♡ Favorite"}</button>{error&&<p role="alert">{error}</p>}</div>;
}
