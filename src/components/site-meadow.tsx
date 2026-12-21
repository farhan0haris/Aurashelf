"use client";
import { MeadowFallback } from "./meadow-fallback";
export function SiteMeadow(){
 return <div className="site-meadow" aria-hidden="true"><MeadowFallback/><div className="site-meadow-veil"/></div>;
}
