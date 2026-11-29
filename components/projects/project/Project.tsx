import Image from 'next/image';
import Link from 'next/link';
import { FaAnglesRight } from 'react-icons/fa6';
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
}

export const Project = ({ description, image, skills, title, url, subtitle, imagePosition, featured }: ProjectProps) => {
  return (
    <div 
      className={`${styles.project} ${imagePosition === 'right' ? styles.project__right : ''} ${featured ? styles.featured : ''}`} 
    >
      <div className={styles.brandFrame}>
        {image ? <Image src={image} alt={`Marca de ${title}`} width={220} height={160} unoptimized /> : <span className={styles.wordmark}>{title}</span>}
      </div>
      <div 
        className={`${styles.project__info}`}
      >
        <h3>
          { title }
          <span>{ subtitle }</span>
        </h3>
        <p>
          { description }
        </p>
        <div className={styles.project__info__skills}>
          {skills?.map((skill, index) => (
              <span key={index}>{ skill }</span>
          ))}
        </div>
        {url && <div className={styles.project__info__button}>
          <Link href={url} target="_blank" rel="noopener noreferrer">Ver repositorio <FaAnglesRight /></Link>
        </div>}
      </div>
    </div>
  )
}