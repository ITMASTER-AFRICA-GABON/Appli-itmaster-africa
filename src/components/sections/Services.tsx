'use client';
import type { ComponentType, CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Code, FileText, GraduationCap, Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';

/* ------------------------------------------------------------------ */
/* Icônes SVG inline — uniquement celles qui posaient problème         */
/* (soulignées en rouge côté lucide-react)                             */
/* ------------------------------------------------------------------ */

type IconProps = {
  className?: string;
  style?: CSSProperties;
};

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const IconSmartphone = ({ className, style }: IconProps) => (
  <svg {...iconProps} className={className} style={style}>
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);

const IconGrid = ({ className, style }: IconProps) => (
  <svg {...iconProps} className={className} style={style}>
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
  </svg>
);

const IconBot = ({ className, style }: IconProps) => (
  <svg {...iconProps} className={className} style={style}>
    <path d="M12 8V4H8" />
    <rect x="4" y="8" width="16" height="12" rx="2" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M15 13v2" />
    <path d="M9 13v2" />
  </svg>
);

const IconFileSpreadsheet = ({ className, style }: IconProps) => (
  <svg {...iconProps} className={className} style={style}>
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2Z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="8" y1="13" x2="16" y2="13" />
    <line x1="8" y1="17" x2="16" y2="17" />
    <line x1="12" y1="13" x2="12" y2="21" />
  </svg>
);

const IconMonitorPlay = ({ className, style }: IconProps) => (
  <svg {...iconProps} className={className} style={style}>
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
    <polygon points="10 8 15 10.5 10 13 10 8" />
  </svg>
);

const IconTerminal = ({ className, style }: IconProps) => (
  <svg {...iconProps} className={className} style={style}>
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" y1="19" x2="20" y2="19" />
  </svg>
);

const IconGlobe = ({ className, style }: IconProps) => (
  <svg {...iconProps} className={className} style={style}>
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
  </svg>
);

const IconShoppingCart = ({ className, style }: IconProps) => (
  <svg {...iconProps} className={className} style={style}>
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const IconWrench = ({ className, style }: IconProps) => (
  <svg {...iconProps} className={className} style={style}>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94Z" />
  </svg>
);

const IconPlug = ({ className, style }: IconProps) => (
  <svg {...iconProps} className={className} style={style}>
    <path d="M12 22v-5" />
    <path d="M9 8V2" />
    <path d="M15 8V2" />
    <path d="M18 8v3a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
  </svg>
);

const IconRocket = ({ className, style }: IconProps) => (
  <svg {...iconProps} className={className} style={style}>
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
    <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </svg>
);

const IconLightbulb = ({ className, style }: IconProps) => (
  <svg {...iconProps} className={className} style={style}>
    <path d="M9 18h6" />
    <path d="M10 22h4" />
    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5.6.6 1.24 1.61 1.41 2.5" />
  </svg>
);

const IconAward = ({ className, style }: IconProps) => (
  <svg {...iconProps} className={className} style={style}>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Types et données des services                                      */
/* ------------------------------------------------------------------ */

type IconComponent = ComponentType<IconProps>;

type ServiceItem = {
  icon: IconComponent;
  name: string;
  description: string;
};

type Service = {
  icon: IconComponent;
  title: string;
  tagline: string;
  href: string;
  items: ServiceItem[];
};

const services: Service[] = [
  {
    icon: Code,
    title: 'Développement Web',
    tagline: 'Conception et développement de solutions web modernes, maintenables et performantes.',
    href: '/services/developpement',
    items: [
      {
        icon: IconGlobe,
        name: 'Création de sites web',
        description: 'Sites vitrines, blogs, portfolios et autres sites sur mesure adaptés à vos besoins.',
      },
      {
        icon: IconGrid,
        name: 'Applications web',
        description: 'ERP, CRM, systèmes de gestion et plateformes en ligne développés sur mesure.',
      },
      {
        icon: IconShoppingCart,
        name: 'Sites e-commerce',
        description: 'Boutiques en ligne avec paiement sécurisé et gestion des commandes.',
      },
      {
        icon: IconWrench,
        name: 'Maintenance & évolution',
        description: 'Correction de bugs, mises à jour et ajout de nouvelles fonctionnalités.',
      },
    ],
  },
  {
    icon: IconSmartphone,
    title: 'Développement Mobile',
    tagline: 'Applications mobiles natives et cross-platform, pensées pour iOS et Android.',
    href: '/services/mobile',
    items: [
      {
        icon: IconSmartphone,
        name: 'Applications Android & iOS',
        description: 'Création d’applications mobiles natives et cross-platform pour Android et iOS.',
      },
      {
        icon: IconWrench,
        name: 'Maintenance mobile',
        description: 'Mise à jour et maintenance continue de vos applications mobiles.',
      },
      {
        icon: IconPlug,
        name: 'Intégration d’API',
        description: 'Paiement, géolocalisation, notifications et autres services externes.',
      },
      {
        icon: IconRocket,
        name: 'Publication & déploiement',
        description: 'Mise en ligne sur le Google Play Store et l’App Store.',
      },
    ],
  },
  {
    icon: GraduationCap,
    title: 'Formations Bureautique',
    tagline: 'Formez-vous aux outils bureautiques indispensables au quotidien professionnel.',
    href: '/services/formations',
    items: [
      {
        icon: FileText,
        name: 'Word',
        description: 'Formation à Microsoft Word : traitement de texte, rédaction et mise en forme.',
      },
      {
        icon: IconFileSpreadsheet,
        name: 'Excel',
        description: 'Formation à Microsoft Excel : tableurs, formules et calculs.',
      },
      {
        icon: IconMonitorPlay,
        name: 'PowerPoint',
        description: 'Formation à Microsoft PowerPoint : présentations professionnelles.',
      },
      {
        icon: Mail,
        name: 'Outlook',
        description: 'Formation à Microsoft Outlook : gestion des e-mails, calendrier et contacts.',
      },
    ],
  },
  {
    icon: BookOpen,
    title: 'Accompagnement Scolaire',
    tagline: 'Soutien personnalisé pour la réussite académique des élèves et étudiants.',
    href: '/services/accompagnement',
    items: [
      {
        icon: IconTerminal,
        name: 'Initiation à la programmation',
        description: 'Découverte des bases de la programmation et de la logique informatique.',
      },
      {
        icon: IconBot,
        name: 'Robotique & algorithmique',
        description: 'Initiation à la robotique et développement de la pensée algorithmique.',
      },
      {
        icon: IconLightbulb,
        name: 'Projets numériques',
        description: 'Accompagnement à la création de sites web, applications et jeux simples.',
      },
      {
        icon: IconAward,
        name: 'Concours & certifications',
        description: 'Préparation aux concours, examens et certifications en informatique.',
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Partenaires / clients qui nous font confiance                      */
/* ------------------------------------------------------------------ */

type Partner = {
  name: string;
  logo: string; // chemin vers l'image, ex: /logos/entreprise1.png
};

const partners: Partner[] = [
  { name: 'Ascoma', logo: '/assets/images/ascoma.png' },
  { name: 'Iitg', logo: '/assets/images/iitg.png' },
  { name: 'Chambre commerce', logo: '/assets/images/chambrecommercegabon.jpeg' },
  { name: 'Level', logo: '/assets/images/level.png' },
  { name: 'UPE', logo: '/assets/images/upe.jpeg' },
  { name: 'Digital Gabonaise', logo: '/assets/images/digitalgabonentreprise.png' },
  { name: 'Douanes', logo: '/assets/images/images.png' },
  { name: 'Kikun Digital Gabon', logo: '/assets/images/kikundigitalgabon.png' },
];

/* ------------------------------------------------------------------ */
/* Composant                                                          */
/* ------------------------------------------------------------------ */

export const Services = () => {
  return (
    <section className="relative overflow-hidden section-padding bg-white">
      {/* Background dynamique — couleurs fixes, plus de primary-500 non résolu */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-0">
        <div className="relative mx-auto h-[420px] max-w-7xl">
          <div
            className="absolute left-1/4 top-10 h-64 w-64 -translate-x-1/2 rounded-full blur-3xl animate-pulse-slow"
            style={{ backgroundColor: 'rgba(8,145,178,0.10)' }}
          />
          <div
            className="absolute left-3/4 top-24 h-72 w-72 -translate-x-1/2 rounded-full blur-3xl animate-pulse-slow"
            style={{ backgroundColor: 'rgba(8,145,178,0.15)', animationDelay: '1.2s' }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(8,145,178,0.20),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(22,163,74,0.12),transparent_45%)]" />
        </div>
      </div>

      <div className="relative container-custom mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-4 max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#16a34a' }} />
            <span
              className="text-sm font-semibold uppercase tracking-widest"
              style={{ color: '#0e7490' }}
            >
              Nos services
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-heading font-bold" style={{ color: '#111827' }}>
            Des solutions adaptées à vos{' '}
            <span style={{ color: '#0891b2' }}>besoins</span>
          </h2>

          <p className="mt-4" style={{ color: '#4b5563' }}>
            Découvrez nos services conçus pour vous accompagner dans votre réussite digitale.
          </p>
        </motion.div>

        {/* Une section par service : titre hors card, puis 4 cards séparées en dessous */}
        <div className="flex flex-col gap-16">
          {services.map((service, index) => {
            const ServiceIcon = service.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                {/* Titre du service — pas de card, juste du texte */}
                <div className="flex items-center gap-3 mb-2">
                  <ServiceIcon className="w-7 h-7" style={{ color: '#0891b2' }} />
                  <h3 className="text-2xl md:text-3xl font-heading font-bold" style={{ color: '#111827' }}>
                    {service.title}
                  </h3>
                </div>

                <p className="mb-6 text-sm leading-relaxed max-w-2xl" style={{ color: '#4b5563' }}>
                  {service.tagline}
                </p>

                {/* 4 cards indépendantes, une par langage/matière */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {service.items.map((item, idx) => {
                    const ItemIcon = item.icon;
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.06, duration: 0.4 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -6 }}
                        className="rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 border"
                        style={{ backgroundColor: '#ffffff', borderColor: '#e5e7eb' }}
                      >
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-sm"
                          style={{ backgroundColor: '#0891b2', color: '#ffffff' }}
                        >
                          <ItemIcon className="w-6 h-6" />
                        </div>
                        <div className="text-base font-heading font-bold mb-2" style={{ color: '#111827' }}>
                          {item.name}
                        </div>
                        <div className="text-sm leading-relaxed" style={{ color: '#6b7280' }}>
                          {item.description}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ---------------------------------------------------------- */}
        {/* Ils nous font confiance                                    */}
        {/* ---------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#16a34a' }} />
            <span
              className="text-sm font-semibold uppercase tracking-widest"
              style={{ color: '#0e7490' }}
            >
              Ils nous font confiance
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-heading font-bold" style={{ color: '#111827' }}>
            Des partenaires qui nous{' '}
            <span style={{ color: '#0891b2' }}>font confiance</span>
          </h2>

          <p className="mt-4 max-w-2xl mx-auto" style={{ color: '#4b5563' }}>
            Entreprises, écoles et institutions nous confient leurs projets digitaux et la
            formation de leurs équipes. Leur confiance est le reflet de notre engagement
            envers la qualité et le professionnalisme.
          </p>
        </motion.div>

        {/* Bandeau défilant des logos (marquee infini) */}
        <div className="relative mt-12 overflow-hidden">
          {/* Fondu sur les bords pour un effet pro */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
            style={{ background: 'linear-gradient(to right, #ffffff, transparent)' }}
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
            style={{ background: 'linear-gradient(to left, #ffffff, transparent)' }}
          />

          <motion.div
            className="flex items-center gap-16"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              duration: 30,
              ease: 'linear',
              repeat: Infinity,
            }}
            style={{ width: 'max-content' }}
          >
            {/* On duplique la liste pour un défilement parfaitement continu */}
            {[...partners, ...partners].map((partner, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center shrink-0 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                style={{ height: '48px', width: '140px' }}
                title={partner.name}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};