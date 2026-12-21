"use client";
import {use} from "react";
import Link from "next/link";
import {useLibrary} from "@/lib/browser-library";
import {ItemForm} from "@/components/item-form";
import {LibraryLoading} from "@/components/library-loading";
export default function EditItemPage(props:PageProps<"/shelf/[id]/edit">){
 const {id}=use(props.params);const {items,ready}=useLibrary();const item=items.find(i=>i.id===Number(id));
 if(!ready)return <LibraryLoading/>;
 if(!item)return <div className="lotus-insight"><h1>Story not found.</h1><Link className="lotus-button" href="/shelf">Return to shelf</Link></div>;
 return <ItemForm key={item.id} item={item} title="Revise your story." subtitle={item.title}/>;
}
