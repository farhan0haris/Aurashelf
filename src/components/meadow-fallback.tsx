"use client";
import {useEffect,useRef} from "react";

// Lightweight canvas landscape, always available even without WebGL.
export function MeadowFallback(){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas)return;const ctx=canvas.getContext("2d");if(!ctx)return;
  let w=1,h=1,raf=0,last=0;
  const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
  function resize(){if(!canvas)return;const d=Math.min(window.devicePixelRatio||1,1.25);w=window.innerWidth;h=window.innerHeight;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx!.setTransform(d,0,0,d,0,0);}
  resize();window.addEventListener("resize",resize);
  const rand=(n:number)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
  function draw(now:number){
   raf=requestAnimationFrame(draw);if(document.hidden||now-last<32)return;last=now;if(canvas!.parentElement?.querySelector('[data-rendered="true"]'))return;
   const t=motion.matches?0:now*.001;const dark=document.documentElement.classList.contains("dark");
   const c=ctx!;const horizon=h*.54;const sky=c.createLinearGradient(0,0,0,horizon);
   sky.addColorStop(0,dark?"#17182e":"#d99caa");sky.addColorStop(1,dark?"#52445e":"#f7c99f");c.fillStyle=sky;c.fillRect(0,0,w,h);
   const sunX=w*.78,sunY=h*.22,r=Math.min(w,h)*.055;
   const halo=c.createRadialGradient(sunX,sunY,r*.4,sunX,sunY,r*4);halo.addColorStop(0,dark?"#c6c5f36b":"#fff1b8b0");halo.addColorStop(1,"transparent");c.fillStyle=halo;c.fillRect(sunX-r*4,sunY-r*4,r*8,r*8);
   c.fillStyle=dark?"#ece5d9":"#fff4c5";c.fillRect(sunX-r,sunY-r,r*2,r*2);
   if(dark){for(let i=0;i<85;i++){c.globalAlpha=.35+.5*(.5+.5*Math.sin(t*.8+i));c.fillStyle="#f7f4d5";c.fillRect(rand(i+21)*w,rand(i+220)*horizon*.9,1+rand(i+4)*2,1+rand(i+4)*2);}c.globalAlpha=1;}
   for(let i=0;i<7;i++){const x=((rand(i+500)*w+t*(18+i*2.2))%(w+230))-150,y=h*(.06+rand(i+700)*.28),s=20+rand(i+91)*24;c.fillStyle=dark?"#a799b140":"#fff2dc99";c.fillRect(x,y,s*4,s*.7);c.fillRect(x+s*.7,y-s*.45,s*2.2,s*.6);}
   for(let j=0;j<3;j++){c.fillStyle=(dark?["#303644","#263a42","#1e3033"]:["#9ba17a","#778b5d","#526f46"])[j];c.beginPath();c.moveTo(0,h);for(let x=0;x<=w+16;x+=16){const y=horizon+j*h*.04+Math.round((Math.sin(x*.004+j*1.8)+Math.sin(x*.012+j))*h*.028/8)*8;c.lineTo(x,y);}c.lineTo(w,h);c.closePath();c.fill();}
   const ground=c.createLinearGradient(0,horizon,0,h);ground.addColorStop(0,dark?"#384c4b":"#839958");ground.addColorStop(1,dark?"#18262b":"#385c36");c.fillStyle=ground;c.fillRect(0,horizon+h*.13,w,h);
   for(let i=0;i<Math.min(1600,Math.round(w*1.4));i++){const depth=rand(i+3100),y=horizon+(h-horizon)*depth,x=rand(i+8)*w,s=2+depth*4,ht=(8+rand(i+400)*24)*(.4+depth*1.5);const sway=(Math.sin(t*2.1+x*.014+depth*5)*.38+Math.sin(t*1.1-x*.009)*.16)*ht;c.fillStyle=(dark?["#4c625b","#344d4c","#778273"]:["#839958","#526d42","#b2ba75"])[i%3];for(let k=0;k<Math.ceil(ht/s);k++){c.fillRect(x+sway*k*s/ht,y-k*s,s,s+1);}if(i%23===0){c.fillStyle=(dark?["#d3968c","#b6b4d4","#f7e7c9"]:["#d3968c","#f7f4d5","#e4b268"])[i%3];const fx=x+sway,fy=y-ht+Math.abs(sway)*.12;c.fillRect(fx-s,fy,s*3,s);c.fillRect(fx,fy-s,s,s*3);}}
  }
  raf=requestAnimationFrame(draw);return()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",resize);};
 },[]);
 return <canvas ref={ref} className="meadow-fallback" aria-hidden="true"/>;
}
