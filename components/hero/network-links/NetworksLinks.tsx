import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Link from 'next/link';
import { FaGitHub, FaLinkedIn } from "react-icons/fa";
import { FaAnglesRight } from "react-icons/fa6";
import styles from './NetworksLinks.module.css';

const networks = {
  github: 'https://github.com/yefertech',
  linkedin: 'https://www.linkedin.com/in/yeferson-zaque',
}

export const NetworksLinks = () => {
  return (
    <div className={styles['networks-links']}>
      <Link href={networks.github} className={styles['networks-links__item']}>
        <FaGithub />
        <span>Github</span>
        <FaAnglesRight />
      </Link>
      <Link href={networks.linkedin} className={styles['networks-links__item']}>
        <FaLinkedin />
        <span>Linkedin</span>
        <FaAnglesRight />
      </Link>
    </div>
  )
}