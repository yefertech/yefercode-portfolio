'use client';
import { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/components/language/LanguageProvider';
import { FiImage, FiChevronLeft, FiChevronRight, FiMaximize2 } from 'react-icons/fi';
import styles from './Project.module.css';
type Capture = {src:string;es:string;en:string};
const approvedCaptures: Record<string,Capture[]> = {};
export function ProjectGallery({title}:{title:string}){
 const {t}=useLanguage();const [index,setIndex]=useState(0);const [expanded,setExpanded]=useState(false);const images=approvedCaptures[title]??[];
 if(!images.length)return null;
 const current=images[index%images.length];const move=(offset:number)=>setIndex(i=>(i+offset+images.length)%images.length);
 return <section><h3><FiImage/> {t('Capturas del proyecto','Project screenshots')}</h3><figure className={styles.gallery}><Image src={current.src} alt={t(current.es,current.en)} width={1200} height={750} unoptimized style={{width:'100%',height:'auto',maxWidth:expanded?'100%':'560px'}}/><figcaption>{t(current.es,current.en)}</figcaption><div className={styles.galleryControls}><button type="button" onClick={()=>move(-1)} aria-label={t('Anterior','Previous')}><FiChevronLeft/></button><span>{index+1} / {images.length}</span><button type="button" onClick={()=>move(1)} aria-label={t('Siguiente','Next')}><FiChevronRight/></button><button type="button" onClick={()=>setExpanded(v=>!v)} aria-label={t('Cambiar tamaño','Resize screenshot')} aria-pressed={expanded}><FiMaximize2/></button><a href={current.src} target="_blank" rel="noopener noreferrer">{t('Ver imagen completa','View full image')}</a></div></figure></section>;
}
