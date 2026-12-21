"use client";
import {useEffect,useRef} from "react";

// Full-viewport pixel meadow. A single Canvas2D animation loop keeps the
// foreground and the scenery independent, including on software-rendered browsers.
export function MeadowFallback(){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas)return;
  const ctx=canvas.getContext("2d",{alpha:false});if(!ctx)return;
  const c=ctx;
  const epoch=performance.now();
  let w=1,h=1,raf=0,last=-Infinity,px=-1000,py=-1000;
  const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
  const random=(n:number)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
  type Plant={x:number;y:number;s:number;ht:number;phase:number;kind:number;tone:number};
  let plants:Plant[]=[];
  let lastTheme:boolean|undefined,lastReduced:boolean|undefined,frames=0,sampleStart=performance.now();
  function resize(){
   const d=Math.min(window.devicePixelRatio||1,1.5);w=window.innerWidth;h=window.innerHeight;
   canvas!.width=Math.round(w*d);canvas!.height=Math.round(h*d);c.setTransform(d,0,0,d,0,0);
   plants=Array.from({length:Math.min(1250,Math.round(w*1.25))},(_,i)=>{
    const z=random(i+3100);return {x:random(i+8)*w,y:h*(.53+.50*z),s:2+z*5,ht:(14+random(i+400)*40)*(.45+z*1.6),phase:random(i+90)*Math.PI*2,kind:i%11===0?1:0,tone:i%3};
   }).sort((a,b)=>a.y-b.y);
   last=-Infinity;delete canvas!.dataset.frames;
  }
  function pointer(e:PointerEvent){px=e.clientX;py=e.clientY;}
  function leave(){px=-1000;py=-1000;}
  resize();window.addEventListener("resize",resize);window.addEventListener("pointermove",pointer,{passive:true});document.documentElement.addEventListener("pointerleave",leave);
  function draw(now:number){
   raf=requestAnimationFrame(draw);if(document.hidden||now-last<1000/40-2)return;last=now;
   const dark=document.documentElement.classList.contains("dark");
   const reduced=motion.matches;
   if(reduced&&lastTheme===dark&&lastReduced===reduced&&last!==-Infinity&&canvas!.dataset.frames) return;
   lastTheme=dark;lastReduced=reduced;
   const t=reduced?0:(now-epoch)*.001;
   const horizon=h*.53;
   const sky=c.createLinearGradient(0,0,0,horizon);
   sky.addColorStop(0,dark?"#15172c":"#d9a2b5");sky.addColorStop(.68,dark?"#3d405c":"#edb6ac");sky.addColorStop(1,dark?"#726078":"#ffdbab");
   c.fillStyle=sky;c.fillRect(0,0,w,h);
   const sunX=w*.78,sunY=h*.23,r=Math.max(17,Math.min(w,h)*.045);
   const halo=c.createRadialGradient(sunX,sunY,r*.4,sunX,sunY,r*4);halo.addColorStop(0,dark?"#c6c5f36b":"#fff1b8b0");halo.addColorStop(1,"transparent");c.fillStyle=halo;c.fillRect(sunX-r*4,sunY-r*4,r*8,r*8);
   c.fillStyle=dark?"#ece5d9":"#fff4c5";c.fillRect(sunX-r,sunY-r,r*2,r*2);
   if(dark){for(let i=0;i<100;i++){c.globalAlpha=.28+.65*(.5+.5*Math.sin(t*1.5+i));c.fillStyle="#f7f4d5";const s=1+random(i+4)*2;c.fillRect(random(i+21)*w,random(i+220)*horizon*.94,s,s);}c.globalAlpha=1;}
   // Large, clearly drifting pixel clouds, with lit tops and shaded undersides.
   for(let i=0;i<8;i++){
    const s=16+random(i+91)*24,x=((random(i+500)*(w+320)+t*(22+i*3))%(w+320))-160,y=h*(.04+random(i+700)*.34);
    c.fillStyle=dark?"#817d9c":"#f6ddcf";c.fillRect(x,y,s*4,s*.65);c.fillRect(x+s*.7,y-s*.55,s*2.4,s*.65);c.fillStyle=dark?"#565570":"#dba3ae";c.fillRect(x+s*.3,y+s*.55,s*3.2,s*.3);
   }
   for(let j=0;j<3;j++){
    c.fillStyle=(dark?["#444459","#364451","#283d43"]:["#9ca281","#788c64","#566f4b"])[j];
    c.beginPath();c.moveTo(0,h);for(let x=0;x<=w+12;x+=12){const y=horizon+j*h*.043+Math.round((Math.sin(x*.004+j*1.8)+Math.sin(x*.012+j))*h*.032/7)*7;c.lineTo(x,y);}c.lineTo(w,h);c.closePath();c.fill();
   }
   const ground=c.createLinearGradient(0,horizon,0,h);ground.addColorStop(0,dark?"#374b49":"#829558");ground.addColorStop(1,dark?"#192b32":"#365b36");c.fillStyle=ground;c.fillRect(0,horizon+h*.13,w,h);
   for(const p of plants){
    const {x,y,s,ht,phase,tone,kind}=p;
    const gust=Math.sin(t*2.4-x*.012+y*.009);
    const wind=motion.matches?0:ht*(.20+.40*gust+.20*Math.sin(t*3.6+phase));
    const distance=Math.hypot(x-px,y-py);const push=motion.matches?0:Math.max(0,1-distance/150)*Math.sign(x-px)*ht*.8;
    const bend=wind+push;
    c.fillStyle=(dark?["#536d64","#385850","#9aa78b"]:["#839958","#4f713e","#b5c181"])[tone];
    const count=Math.ceil(ht/s);
    for(let k=0;k<count;k++){const q=k/count;c.fillRect(x+bend*q*q,y-k*s+Math.abs(bend)*q*q*.12,s,s+1);}
    if(kind){
     const fx=x+bend,fy=y-ht+Math.abs(bend)*.12;
     const fs=s*1.65;
     c.fillStyle=(dark?["#d3968c","#b6b4d4","#f7e7c9"]:["#d3968c","#f7f4d5","#efb879"])[tone];
     c.fillRect(fx-fs,fy,fs*3,fs);c.fillRect(fx,fy-fs,fs,fs*3);
     c.fillStyle=dark?"#e2c596":"#e6a44b";c.fillRect(fx,fy,fs,fs);
    }
   }
   // Fireflies/pollen visibly travel across the foreground, not just flicker.
   if(!motion.matches)for(let i=0;i<22;i++){
    const x=(random(i+801)*w+t*(9+random(i+802)*13))%(w+20),y=h*(.48+random(i+803)*.46)+Math.sin(t*1.3+i)*12;
    c.globalAlpha=.3+.6*(.5+.5*Math.sin(t*2+i));c.fillStyle=dark?"#e6cba1":"#fff6c5";c.fillRect(x,y,2+i%2,2+i%2);
   }
   c.globalAlpha=1;
   frames++;canvas!.dataset.frames=String(frames);
   if(now-sampleStart>=1000){canvas!.dataset.fps=(frames*1000/(now-sampleStart)).toFixed(1);frames=0;sampleStart=now;}
  }
  raf=requestAnimationFrame(draw);
  return()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",resize);window.removeEventListener("pointermove",pointer);document.documentElement.removeEventListener("pointerleave",leave);};
 },[]);
 return <canvas ref={ref} className="meadow-fallback" aria-hidden="true"/>;
}
