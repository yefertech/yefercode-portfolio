import Image from 'next/image';
import styles from './Hero.module.css';
import { NetworksLinks } from '@/components';

export const Hero = () => {
  return (
    <>
      <main className={styles.hero}>
        <div className={styles.hero__container}>
          <div className={styles['hero__container--info']}>
            <div className={styles['hero__container--info--name']}>
              <Image src='/img/icons/hand.svg' alt='Saludo' width={18} height={25} />
              <h1>¡Hola! soy Camilo Zaque</h1>
            </div>
            <div className={styles['hero__container--info--title']}>
              <h4>Código, seguridad y soluciones reales</h4>
              <h2>
                Soy <span>Ingeniero de Sistemas</span> y <span> Desarrollador de Software
                </span>, apasionado por crear soluciones innovadoras.
              </h2>
            </div>
            <div className={styles['hero__container--info--description']}>
              <p>
                Desarrollo aplicaciones y herramientas orientadas a la gestión pública, la seguridad de la información y la automatización de procesos, con especial atención a la experiencia de usuario y la trazabilidad.
              </p>
              <NetworksLinks />
            </div>
          </div>
          <div className={styles['hero__container--image']}>
            <Image
              src="/img/developer.svg"
              alt="Software Developer"
              width={380}
              height={353}
            />
          </div>
        </div>
      </main>
    </>
  )
}