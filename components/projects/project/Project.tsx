'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useId, useRef } from 'react';
import { FaAnglesRight } from 'react-icons/fa6';
import { FiX, FiTarget, FiCheckCircle, FiCode, FiInfo } from 'react-icons/fi';
import styles from './Project.module.css';

interface ProjectProps {
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  skills: string[];
  url: string;
  featured?: boolean;
  imagePosition?: 'left' | 'right';
  purpose: string;
  features: string[];
  technologies: string[];
  note?: string;
  dependencies: string[];
  devTools: string[];
}

export const Project = ({ title, subtitle, description, image, skills, url, featured, imagePosition, purpose, features, technologies, note, dependencies, devTools }: ProjectProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const previousOverflow = useRef('');
  const open = () => {
    if (!dialog.current || dialog.current.open) return;
    dialog.current.showModal();
    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  };
  const onClose = () => {
    document.body.style.overflow = previousOverflow.current;
    trigger.current?.focus({ preventScroll: true });
  };
  return (
    <article className={`${styles.project} ${imagePosition === 'right' ? styles.project__right : ''} ${featured ? styles.featured : ''}`}>
      <div className={styles.brandFrame}>
        <Image src={image} alt={`Marca de ${title}`} width={180} height={180} unoptimized />
      </div>
      <div className={styles.project__info}>
        <h3>{title} <span>{subtitle}</span></h3>
        <p>{description}</p>
        <div className={styles.project__info__skills}>{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
        <div className={styles.project__info__button}>
          <button type="button" ref={trigger} onClick={open} aria-haspopup="dialog">Conocer proyecto <FaAnglesRight aria-hidden="true"/></button>
          {url && <Link href={url} target="_blank" rel="noopener noreferrer">Ver repositorio <FaAnglesRight aria-hidden="true"/></Link>}
        </div>
      </div>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby={titleId} onClose={onClose} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className={styles.dialogContent}>
          <header className={styles.dialogHeader}>
            <Image src={image} alt="" width={60} height={60} unoptimized />
            <div><span className={styles.dialogEyebrow}>{subtitle}</span><h2 id={titleId}>{title}</h2></div>
            <button type="button" className={styles.close} aria-label="Cerrar ficha del proyecto" onClick={() => dialog.current?.close()}><FiX aria-hidden="true"/></button>
          </header>
          <div className={styles.dialogBody}>
            <section><h3><FiTarget aria-hidden="true"/> Propósito</h3><p>{purpose}</p></section>
            <section><h3><FiCheckCircle aria-hidden="true"/> Funciones principales</h3><ul className={styles.featureList}>{features.map(feature => <li key={feature}>{feature}</li>)}</ul></section>
            <section><h3><FiCode aria-hidden="true"/> Tecnologías y herramientas</h3><div className={styles.techList}>{technologies.map(tech => <span key={tech}>{tech}</span>)}</div></section>
            <details className={styles.dependencyDetails}><summary>Dependencias y herramientas de desarrollo declaradas</summary><h4>Dependencias directas</h4><div className={styles.techList}>{dependencies.map(dep => <span key={dep}>{dep}</span>)}</div>{devTools.length > 0 && <><h4>Desarrollo y pruebas</h4><div className={styles.techList}>{devTools.map(dep => <span key={dep}>{dep}</span>)}</div></>}</details>
            {note && <p className={styles.note}><FiInfo aria-hidden="true"/><span>{note}</span></p>}
          </div>
          <footer className={styles.dialogFooter}>{url && <Link href={url} target="_blank" rel="noopener noreferrer">Ver repositorio</Link>}<button type="button" onClick={() => dialog.current?.close()}>Cerrar</button></footer>
        </div>
      </dialog>
    </article>
  );
};
