'use client';
import {useEffect,useState} from 'react';
import {usePathname} from 'next/navigation';
interface ScrollExperienceProps {showTop?:boolean}
export default function ScrollExperience({showTop=true}:ScrollExperienceProps){
 const [progress,setProgress]=useState(0); const path=usePathname();
 useEffect(()=>{const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setProgress(max>0?Math.min(100,Math.max(0,window.scrollY/max*100)):0)};update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target)}}),{threshold:0.08});document.querySelectorAll('[data-reveal]').forEach(el=>observer.observe(el));return()=>{observer.disconnect();window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}},[path]);
 return <><div aria-hidden="true" className="scroll-progress" style={{width:`${progress}%`}}/>{showTop&&progress>15&&<button className="back-top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>↑</button>}</>;
}
