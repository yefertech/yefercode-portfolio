'use client';
import { useEffect, useRef } from 'react';
import styles from './Motion.module.css';

const clamp=(n:number)=>Math.max(0,Math.min(1,n));
export function MotionDirector(){
 const progress=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const root=document.getElementById('portfolio-story');
  if(!root)return;
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0;
  let nodes:HTMLElement[]=[];
  let visible=new Set<HTMLElement>();
  let observer:IntersectionObserver|undefined;
  const paint=()=>{
   frame=0;
   const height=window.innerHeight;
   const total=document.documentElement.scrollHeight-height;
   progress.current?.style.setProperty('--page-progress',String(total>0?clamp(window.scrollY/total):0));
   if(media.matches)return;
   for(const node of Array.from(visible)){
    const rect=node.getBoundingClientRect();
    const p=clamp((height*.94-rect.top)/(Math.min(rect.height,height*.55)+height*.12));
    node.style.setProperty('--story-progress',p.toFixed(4));
    node.style.setProperty('--story-draw',String(1-p));
    node.style.setProperty('--story-shift',((1-p)*18).toFixed(2)+'px');
    node.style.setProperty('--story-alpha',String(.72+.28*p));
   }
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(paint);};
  const clear=()=>{observer?.disconnect();visible.clear();nodes.forEach(node=>{node.removeAttribute('data-motion-ready');node.style.removeProperty('--story-progress');node.style.removeProperty('--story-draw');node.style.removeProperty('--story-shift');node.style.removeProperty('--story-alpha');});};
  const setup=()=>{
   clear();nodes=Array.from(root.querySelectorAll<HTMLElement>('[data-story]'));
   if(media.matches){schedule();return;}
   // Content remains readable before observation and when scripts are unavailable.
   if('IntersectionObserver' in window){
    observer=new IntersectionObserver(entries=>{for(const entry of entries){const node=entry.target as HTMLElement;if(entry.isIntersecting){visible.add(node);node.setAttribute('data-motion-ready','');}else{visible.delete(node);node.removeAttribute('data-motion-ready');}}schedule();},{rootMargin:'160px 0px',threshold:0});
    nodes.forEach(node=>observer?.observe(node));
   }else{visible=new Set(nodes);nodes.forEach(node=>node.setAttribute('data-motion-ready',''));}
   schedule();
  };
  const mutations=new MutationObserver(records=>{if(records.some(record=>record.type==='childList'&&Array.from(record.addedNodes).some(node=>node instanceof Element&&(node.matches('[data-story]')||node.querySelector('[data-story]')))))setup();});
  mutations.observe(root,{childList:true,subtree:true});
  const resize=typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):undefined;resize?.observe(root);
  setup();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);media.addEventListener('change',setup);
  return()=>{clear();mutations.disconnect();resize?.disconnect();if(frame)cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);media.removeEventListener('change',setup);};
 },[]);
 return <div ref={progress} className={styles.progress} aria-hidden="true"><span/></div>;
}
