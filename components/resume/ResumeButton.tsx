'use client';
import {useRef,useId} from 'react';
import {FiFileText,FiDownload,FiX,FiExternalLink} from 'react-icons/fi';
import {useLanguage} from '@/components/language/LanguageProvider';
import {resumeData} from './resumeData';
import styles from './Resume.module.css';
export function ResumeButton(){
 const {t,language}=useLanguage();const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null);const titleId=useId();const oldOverflow=useRef('');
 const data=resumeData[language];const file='/cv/Yeferson-Camilo-Zaque-Bautista-'+language+'.pdf';
 const open=()=>{const node=dialog.current;if(!node||node.open)return;oldOverflow.current=document.body.style.overflow;node.showModal();document.body.style.overflow='hidden';};
 const close=()=>{document.body.style.overflow=oldOverflow.current;trigger.current?.focus({preventScroll:true});};
 return <><button ref={trigger} type="button" className={styles.trigger} aria-haspopup="dialog" aria-label={t('Hoja de vida','Résumé')} title={t('Hoja de vida','Résumé')} onClick={open}><FiFileText aria-hidden="true"/></button><dialog ref={dialog} className={styles.dialog} aria-labelledby={titleId} onClose={close} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}}><div className={styles.shell}><header className={styles.toolbar}><div><span>{t('Documento profesional','Professional document')}</span><h2 id={titleId}>{t('Hoja de vida','Résumé')}</h2></div><a className={styles.download} href={file} download><FiDownload aria-hidden="true"/><span>{t('Descargar PDF','Download PDF')}</span></a><button type="button" className={styles.trigger} onClick={()=>dialog.current?.close()} aria-label={t('Cerrar','Close')}><FiX/></button></header><div className={styles.body}><article className={styles.paper}><h3>{resumeData.name}</h3><p className={styles.role}>{data.role}</p><p className={styles.links}>Gachetá, Colombia · <a href="https://github.com/yefertech" target="_blank" rel="noopener noreferrer">GitHub <FiExternalLink/></a> · <a href="https://www.linkedin.com/in/yeferson-zaque" target="_blank" rel="noopener noreferrer">LinkedIn <FiExternalLink/></a></p><p>{data.profile}</p>{data.sections.map(([heading,items])=><section key={heading as string}><h4>{heading as string}</h4>{(items as string[][]).map(([name,date,description])=><div className={styles.item} key={name}><strong>{name}</strong>{date&&<small>{date}</small>}<p>{description}</p></div>)}</section>)}</article></div></div></dialog></>;
}
