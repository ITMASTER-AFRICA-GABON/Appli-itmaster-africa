
// Icônes en SVG pur (ne dépendent pas de lucide-react)
const TargetIcon = ({ className = "w-8 h-8" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="6"/>
    <circle cx="12" cy="12" r="2"/>
  </svg>
);

const AwardIcon = ({ className = "w-8 h-8" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="8" r="6"/>
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
  </svg>
);

const HeartIcon = ({ className = "w-8 h-8" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

const UsersIcon = ({ className = "w-8 h-8" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

export const values = [
  {
    icon: TargetIcon,
    title: 'Notre Mission',
    description: 'Démocratiser l\'accès aux technologies numériques en Afrique en proposant des solutions innovantes et accessibles.'
  },
  {
    icon: UsersIcon,
    title: 'Notre Vision',
    description: 'Devenir le leader de la transformation digitale en Afrique, en formant la prochaine génération de talents technologiques.'
  },
  {
    icon: AwardIcon,
    title: 'Nos Valeurs',
    description: 'Excellence, innovation, intégrité et passion pour la technologie. Nous croyons en un avenir numérique pour tous.'
  },
  {
    icon: HeartIcon,
    title: 'Notre Engagement',
    description: 'Accompagner nos clients et partenaires dans leur réussite avec des solutions sur mesure et un support de qualité.'
  }
];

export const team = [
  {
    name: 'BITSANGOU Koeur Happy Chancel',
    role: 'CEO & Fondateur',
    bio: 'Passionné par les technologies et l\'innovation en Afrique. Expert en développement des applications web & mobiles et en formation.',
    image: '/assets/images/image4.jpeg'
  },
  {
    name: 'Marie Diallo',
    role: 'Directrice des Opérations',
    bio: 'Experte en gestion de projets et en stratégie digitale. Engagée pour l\'éducation et l\'innovation en Afrique.',
    image: '/assets/images/image7.jpg'
  },
  {
    name: 'OKOMBI Fortune',
    role: 'Lead Developer',
    bio: 'Développeur full-stack passionné par les nouvelles technologies et la création de solutions innovantes.',
    image: '/assets/images/image2.jpeg'
  }
];