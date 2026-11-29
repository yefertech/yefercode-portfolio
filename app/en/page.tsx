import type { Metadata } from 'next';
import PortfolioPage from '@/components/portfolio/PortfolioPage';
export const metadata: Metadata = {title:'YeferTech | Portfolio',description:'Software engineering, cybersecurity, GovTech and automation.',alternates:{canonical:'/en',languages:{es:'/',en:'/en'}},openGraph:{locale:'en_US',title:'YeferTech | Portfolio',description:'Code, security and real-world solutions.',images:[{url:'/img/social-card.png',width:1200,height:630}]}};
export default function EnglishHome(){return <PortfolioPage initialLanguage="en"/>;}
