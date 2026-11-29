'use client';
import { useLanguage } from '@/components/language/LanguageProvider';
import { HeroCircuit } from '@/components/motion/StoryGraphics';
import Image from 'next/image';
import styles from './Hero.module.css';
import { NetworksLinks } from '@/components';

export const Hero = () => {
  const { t } = useLanguage();
  return (
    <>
      <main className={styles.hero}>
        <div className={styles.hero__container}>
          <div className={styles['hero__container--info']}>
            <div className={styles['hero__container--info--name']}>
              <Image src='/img/icons/hand.svg' alt='' width={18} height={25} />
              <h1>{t('¡Hola! soy Camilo Zaque', "Hi! I'm Camilo Zaque")}</h1>
            </div>
            <div className={styles['hero__container--info--title']}>
              <h4>{t('Código, seguridad y soluciones reales','Code, security and real-world solutions')}</h4>
              <h2>
                {t('Soy','I am a')} <span>{t('Ingeniero de Sistemas','Systems Engineer')}</span> {t('y','and a')} <span>{t('Desarrollador de Software','Software Developer')}</span>{t(', apasionado por crear soluciones innovadoras.',', passionate about building innovative solutions.')}
              </h2>
            </div>
            <div className={styles['hero__container--info--description']}>
              <p>
                {t('Desarrollo aplicaciones y herramientas orientadas a la gestión pública, la seguridad de la información y la automatización de procesos, con especial atención a la experiencia de usuario y la trazabilidad.','I develop applications and tools for public administration, information security and process automation, with a focus on user experience and traceability.')}
              </p>
              <NetworksLinks />
            </div>
          </div>
          <div className={styles['hero__container--image']}>
            <HeroCircuit />
            <Image
              src="/img/developer.svg"
              alt={t("Ilustración de desarrollo de software","Software development illustration")}
              width={380}
              height={353}
            />
          </div>
        </div>
      </main>
    </>
  )
}