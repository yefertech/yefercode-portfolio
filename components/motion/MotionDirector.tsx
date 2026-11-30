'use client';
import {useEffect,useRef} from 'react';
import styles from './Motion.module.css';
const clamp=(n:number)=>Math.max(0,Math.min(1,n));
const ease=(n:number)=>n*n*(3-2*n);
export function MotionDirector(){
 const progress=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const root=document.getElementById('portfolio-story');if(!root)return;
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  const nodes=new Set<HTMLElement>(),visible=new Set<HTMLElement>();let frame=0;let observer:IntersectionObserver|undefined;
  const reset=(node:HTMLElement)=>{node.removeAttribute('data-motion-ready');node.removeAttribute('data-motion-visible');['--story-progress','--story-draw','--story-shift','--story-alpha','--motion-depth'].forEach(v=>node.style.removeProperty(v));};
  const paint=()=>{frame=0;if(document.hidden)return;const h=window.innerHeight,total=document.documentElement.scrollHeight-h;progress.current?.style.setProperty('--page-progress',String(total>0?clamp(window.scrollY/total):0));if(media.matches)return;
   const samples=Array.from(visible).map(node=>({node,rect:node.getBoundingClientRect()}));
   samples.forEach(({node,rect})=>{const raw=clamp((h*.96-rect.top)/(Math.min(rect.height,h*.55)+h*.12));const p=ease(raw);node.style.setProperty('--story-progress',p.toFixed(4));node.style.setProperty('--story-draw',(1-p).toFixed(4));node.style.setProperty('--story-shift',((1-p)*16).toFixed(2)+'px');node.style.setProperty('--story-alpha',String(.82+.18*p));node.style.setProperty('--motion-depth',(clamp((h-rect.top)/(h+rect.height))-.5).toFixed(4));node.setAttribute('data-motion-ready','');node.toggleAttribute('data-motion-visible',rect.bottom>0&&rect.top<h);});
  };
  const schedule=()=>{if(!frame&&!document.hidden)frame=requestAnimationFrame(paint);};
  const sync=()=>{const next=new Set(Array.from(root.querySelectorAll<HTMLElement>('[data-story]')));nodes.forEach(node=>{if(!next.has(node)){observer?.unobserve(node);visible.delete(node);reset(node);nodes.delete(node);}});next.forEach(node=>{if(nodes.has(node))return;nodes.add(node);if(!media.matches){if(observer)observer.observe(node);else visible.add(node);}});schedule();};
  const setup=()=>{observer?.disconnect();visible.clear();nodes.forEach(reset);nodes.clear();if(!media.matches&&'IntersectionObserver'in window)observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{const node=entry.target as HTMLElement;if(!nodes.has(node))return;if(entry.isIntersecting)visible.add(node);else{visible.delete(node);reset(node);}});schedule();},{rootMargin:'160px 0px',threshold:0});else observer=undefined;sync();};
  const mutations=new MutationObserver(records=>{if(records.some(r=>r.type==='childList'))sync();});mutations.observe(root,{childList:true,subtree:true});
  const resize=typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):undefined;resize?.observe(root);
  const visibility=()=>{root.toggleAttribute('data-motion-paused',document.hidden);if(document.hidden&&frame){cancelAnimationFrame(frame);frame=0;}else schedule();};
  setup();visibility();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);document.addEventListener('visibilitychange',visibility);media.addEventListener('change',setup);
  return()=>{observer?.disconnect();nodes.forEach(reset);mutations.disconnect();resize?.disconnect();if(frame)cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);document.removeEventListener('visibilitychange',visibility);media.removeEventListener('change',setup);root.removeAttribute('data-motion-paused');};
 },[]);
 return <div ref={progress} className={styles.progress} aria-hidden="true"><span/></div>;
}
