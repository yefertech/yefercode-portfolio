'use client';
import { useLanguage } from '@/components/language/LanguageProvider';
import { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import Link from 'next/link';
import Image from 'next/image';
import { Switch } from '@/components';
import { PiMoonStarsFill } from "react-icons/pi";
import styles from './Header.module.css';

export const Header = () => {
  const { t, language, setLanguage } = useLanguage();
  const [active, setActive] = useState('inicio');
  const [menu, setMenu] = useState(false);
  const items = [{id:'inicio',label:t('Inicio','Home')},{id:'habilidades',label:t('Habilidades','Skills')},{id:'experiencia',label:t('Experiencia','Experience')},{id:'proyectos',label:t('Proyectos','Projects')},{id:'contacto',label:t('Contacto','Contact')}];
  useEffect(() => {
    const ids = ['inicio','habilidades','experiencia','proyectos','contacto'];
    const update = () => {
      const current = [...ids].reverse().find(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 130);
      setActive(current ?? 'inicio');
    };
    update(); window.addEventListener('scroll', update, {passive:true}); window.addEventListener('resize', update);
    return () => {window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};
  }, []);
  return (
    <header className={styles.header}>
      <div>
        <Link href="#inicio">
          <span className="yefertech-brand" role="img" aria-label="YeferTech"><Image className="brand-light" src="/img/yefertech-light.png" alt="" width={64} height={50} unoptimized /><Image className="brand-dark" src="/img/yefertech-dark.png" alt="" width={64} height={50} unoptimized /></span>
        </Link>
        <nav id="portfolio-navigation" className={styles.navigation + (menu ? ' ' + styles.navigationOpen : '')} aria-label={t('Navegación principal','Main navigation')} onKeyDown={e => {if(e.key==='Escape')setMenu(false);}}>
          {items.map(item => <a key={item.id} href={'#'+item.id} aria-current={active===item.id?'location':undefined} onClick={()=>{setActive(item.id);setMenu(false);}}>{item.label}</a>)}
        </nav>
        <div className={styles.controls}>
          <button type="button" className={styles.menuButton} aria-expanded={menu} aria-controls="portfolio-navigation" aria-label={t('Menú de navegación','Navigation menu')} onClick={()=>setMenu(!menu)}>{menu?<FiX/>:<FiMenu/>}</button>
          <div className={styles.languageSwitch} role="group" aria-label={t('Idioma','Language')}>
            <button type="button" lang="es" aria-label="Español" aria-pressed={language === 'es'} onClick={() => setLanguage('es')}>ES</button>
            <button type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
          </div>
          <div className={styles['switch-mode']}>
            <Switch />
            <span className={styles['switch-mode__icon']}>
              <PiMoonStarsFill />
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}