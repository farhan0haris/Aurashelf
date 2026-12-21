"use client";
import {useState} from "react";
import {useRouter} from "next/navigation";
import {removeItem} from "@/lib/browser-library";
export function DeleteButton({id}:{id:number}){
 const router=useRouter();const [error,setError]=useState("");
 return <div><button type="button" className="lotus-secondary lotus-danger" onClick={()=>{if(!confirm("Delete this story? This cannot be undone."))return;try{removeItem(id);router.push("/shelf");}catch(e){setError(e instanceof Error?e.message:"Unable to delete.");}}}>Delete story</button>{error&&<p role="alert">{error}</p>}</div>;
}
