'use client';
import { useLanguage } from '@/components/language/LanguageProvider';
import { Title, Work } from '@/components';
import styles from './Experience.module.css';

export const Experience = () => {
  const { t } = useLanguage();
  return (
    <section id="experiencia" className={styles.experience}>
      <div className={styles.experience__container}>
        <Title title={t("Experiencia","Experience")} smallTitle={t("Actividades","Activities")} />
        <Work kind={0}
          date={t("Enfoque profesional actual","Current professional focus")}
          title={t("Ingeniería de software y Gobierno Digital","Software engineering and digital government")}
          description={t("Diseño de soluciones para gestión institucional, correspondencia, planeación territorial, inventarios, seguridad de la información y automatización documental.","Designing solutions for institutional administration, correspondence, territorial planning, inventory, information security and document automation.")}
          skills={['GovTech', t('Ciberseguridad','Cybersecurity'), t('Automatización','Automation'), 'Full-stack']}
        />
        <Work kind={1}
          date={t("Febrero - Octubre 2023","February – October 2023")}
          description={t("Diseño, desarrollo y despliegue de soluciones web personalizadas y eficientes, realizando la creación de experiencias de usuario atractivas y funcionales, desde el concepto inicial hasta la implementación, usando lenguajes de programación front-end y back-end, con enfoque en la optimización del rendimiento y la usabilidad.","Designed, developed and deployed efficient custom web solutions, creating engaging and functional user experiences from concept to implementation using frontend and backend programming, with a focus on performance and usability.")}
          title={t("Desarrollador Web Freelancer","Freelance Web Developer")}
          skills={['Next JS', 'Vue JS', 'Express', 'REST API']}
        />
        <Work kind={2}
          date={t("Octubre - Diciembre 2022","October – December 2022")}
          description={t("Como profesional de apoyo en mantenimiento de equipos, soporte en seguridad de datos y reparación de dispositivos, mi enfoque se centra en garantizar el funcionamiento óptimo de los equipos, proteger la integridad de los datos y solucionar cualquier problema relacionado con los dispositivos.","Provided equipment maintenance, data security support and device repair, focusing on reliable operation, data integrity and troubleshooting.")}
          title={t("Apoyo mantenimiento a equipos de la entidad","Institutional IT equipment maintenance support")}
          skills={[t('Mantenimiento de equipos','Equipment maintenance'), t('Soporte en seguridad de datos','Data security support'), t('Reparación de dispositivos','Device repair')]}
          lastChild
        />
        
      </div>
    </section>
  )
}