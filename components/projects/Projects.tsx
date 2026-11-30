'use client';
import { useEffect, useState } from 'react';
import { useLanguage } from '@/components/language/LanguageProvider';
import { EcosystemMap } from './EcosystemMap';
import { englishProjects } from './projects.en';
import { Project, Title } from '@/components'
import styles from './Projects.module.css'

import { projects } from './projectCatalog';

export const Projects = () => {
  const { t, language } = useLanguage();
  const [selected, setSelected] = useState<string|null>(null);
  useEffect(() => {
    const open = (event: Event) => {
      const name=(event as CustomEvent<string>).detail;
      if(projects.some(p=>p.title===name))setSelected(name);
    };
    window.addEventListener('yefertech:open-project',open);
    return()=>window.removeEventListener('yefertech:open-project',open);
  }, []);
  return (
  <section className={styles.projects} id="proyectos">
    <div className={styles.projects__container}>
      <Title title={t("Proyectos","Projects")} smallTitle={t("Ecosistema YeferTech","YeferTech ecosystem")} />
      <EcosystemMap onSelect={setSelected} projects={projects.map(project=>({title:project.title,description:language==='en'?englishProjects[project.title].description:project.description}))}/>
      {projects.map(project => <Project key={project.title} {...project} {...(language === 'en' ? englishProjects[project.title] : {})} isOpen={selected === project.title} onDismiss={() => setSelected(null)} />)}
    </div>
  </section>
);
};
