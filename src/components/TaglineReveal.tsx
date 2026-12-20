"use client";
import {useEffect,useRef,useState} from "react";
export default function TaglineReveal({text}:{text:string}){
 const ref=useRef<HTMLParagraphElement>(null); const [on,setOn]=useState(false);
 useEffect(()=>{const el=ref.current; if(!el)return;  const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){setOn(true);o.disconnect()}},{threshold:.35}); o.observe(el); return()=>o.disconnect()},[]);
 return <p ref={ref} className="max-w-[680px] text-4xl font-semibold leading-tight sm:text-5xl">{text.split(" ").map((w,i)=><span key={i} style={{opacity:on?1:.85,transition:`opacity .5s cubic-bezier(.22,1,.36,1) ${i*60}ms`}}>{w} </span>)}</p>
}
