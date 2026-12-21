"use client";
import dynamic from "next/dynamic";
import {useSyncExternalStore} from "react";
import {MeadowFallback} from "./meadow-fallback";

const Meadow = dynamic(()=>import("./meadow-blush"),{ssr:false});
function subscribe(cb:()=>void){
  const observer=new MutationObserver(cb);
  observer.observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
  return ()=>observer.disconnect();
}
function readTheme(){return document.documentElement.classList.contains("dark");}
function readServerTheme(){return false;}
function subscribeMotion(cb:()=>void){
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change",cb);
  return ()=>media.removeEventListener("change",cb);
}
function readMotion(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches;}
function serverMotion(){return true;}
export function SiteMeadow(){
  const dark=useSyncExternalStore(subscribe,readTheme,readServerTheme);
  const reduced=useSyncExternalStore(subscribeMotion,readMotion,serverMotion);
  return <div className="site-meadow" aria-hidden="true">
    <MeadowFallback/>
    {!reduced&&<Meadow flowers={4} grass={3.5} horizon={57} seed={7} voxelSize={8} depthBlur={2} haze={4} hover={8} wind={10} speed={9} cloudSpeed={8} sky={{top:"#E2B7AE",horizon:"#F7D4B8",glow:"#F7E6B0"}} day={{cycle:false,time:dark?0:18,length:120}}/>}
    <div className="meadow-drift" />
    <div className="site-meadow-veil"/>
  </div>;
}
