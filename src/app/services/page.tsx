'use client';

import type { ComponentType, CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { Code, GraduationCap, BookOpen, ArrowRight, FileText, Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';

/* ------------------------------------------------------------------ */
/* Icônes SVG inline — mêmes icônes que dans Services.tsx              */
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
/* Types et données des services (identiques à Services.tsx)          */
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
  price: string;
  items: ServiceItem[];
};

const services: Service[] = [
  {
    icon: Code,
    title: 'Développement Web',
    tagline: 'Conception et développement de solutions web modernes, maintenables et performantes.',
    price: 'À partir de 500 000 FCFA',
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
    price: 'À partir de 800 000 FCFA',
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
    price: 'À partir de 150 000 FCFA',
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
    price: 'À partir de 75 000 FCFA',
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

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Header */}
        <section
          className="relative overflow-hidden py-24"
          style={{ backgroundColor: '#0f172a', color: '#ffffff' }}
        >
          {/* Halos de marque + grille discrète, cohérent avec le hero de la page À propos */}
          <div className="pointer-events-none absolute inset-0 -z-0">
            <div className="absolute -top-24 -left-10 h-80 w-80 rounded-full bg-[#0891b2]/25 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#16a34a]/20 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
                backgroundSize: '26px 26px',
              }}
            />
          </div>

          <div className="container-custom mx-auto px-4 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <div
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2 mb-6"
                style={{ borderColor: 'rgba(255,255,255,0.2)', backgroundColor: 'rgba(255,255,255,0.06)' }}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#16a34a' }} />
                <span className="text-sm font-semibold" style={{ color: '#67e8f9' }}>
                  Ce que nous proposons
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
                Nos <span style={{ color: '#22d3ee' }}>Services</span>
              </h1>
              <p className="text-xl" style={{ color: 'rgba(255,255,255,0.75)' }}>
                Des solutions innovantes adaptées à vos besoins pour vous accompagner dans votre
                réussite digitale.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services par sections — même structure que Services.tsx */}
        <section className="section-padding" style={{ backgroundColor: '#f8fafc', colorScheme: 'light' }}>
          <div className="container-custom mx-auto px-4">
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
                    {/* Titre du service — icône, titre, tagline, prix */}
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm"
                        style={{ backgroundColor: '#0891b2', color: '#ffffff' }}
                      >
                        <ServiceIcon className="w-6 h-6" />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-heading font-bold" style={{ color: '#111827' }}>
                        {service.title}
                      </h2>
                      <span
                        className="ml-auto text-sm font-semibold px-3 py-1 rounded-full"
                        style={{ backgroundColor: '#e0f2fe', color: '#0e7490' }}
                      >
                        {service.price}
                      </span>
                    </div>

                    <p className="mb-6 text-sm leading-relaxed max-w-2xl" style={{ color: '#4b5563' }}>
                      {service.tagline}
                    </p>

                    {/* 4 cards de sous-services */}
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

                    {/* Bouton demande de devis, propre à chaque section */}
                    <div className="mt-6">
                      <Button
                        variant="primary"
                        size="sm"
                        href="/contact"
                        className="!bg-[#0891b2] hover:!bg-[#0e7490] !text-white !border-0 shadow-sm"
                        style={{ color: '#ffffff' }}
                      >
                        <span style={{ color: '#ffffff' }} className="inline-flex items-center gap-1.5 font-semibold">
                          Demander un devis
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </Button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section — bordures zigzag + rayures animées, cohérent avec CTA.tsx */}
        <section
          className="relative overflow-hidden section-padding"
          style={{ backgroundColor: '#0e7490', color: '#ffffff' }}
        >
          {/* Bordure zigzag haute — mordant sur la section grille (#f8fafc) au-dessus */}
          <div
            className="absolute top-0 inset-x-0 h-6 -translate-y-full"
            style={{
              backgroundColor: '#0e7490',
              clipPath:
                'polygon(0% 100%, 6.66% 0%, 13.33% 100%, 20% 0%, 26.66% 100%, 33.33% 0%, 40% 100%, 46.66% 0%, 53.33% 100%, 60% 0%, 66.66% 100%, 73.33% 0%, 80% 100%, 86.66% 0%, 93.33% 100%, 100% 0%, 100% 100%, 0% 100%)',
            }}
          />

          <div className="pointer-events-none absolute inset-0 -z-0">
            <div className="absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-[#16a34a]/25 blur-3xl" />
            {/* Rayures diagonales animées, en écho au motif zigzag */}
            <motion.div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(135deg, #ffffff 0px, #ffffff 2px, transparent 2px, transparent 22px)',
              }}
              animate={{ backgroundPositionX: ['0px', '200px'] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            />
          </div>

          <div className="container-custom mx-auto px-4 text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6"
                style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
              >
                <span className="relative flex h-2 w-2">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ backgroundColor: '#4ade80' }}
                  />
                  <span
                    className="relative inline-flex rounded-full h-2 w-2"
                    style={{ backgroundColor: '#4ade80' }}
                  />
                </span>
                <span className="text-sm font-semibold text-white">Réponse sous 24h</span>
              </motion.div>

              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                Prêt à démarrer votre projet ?
              </h2>
              <p className="text-lg mb-8" style={{ color: 'rgba(255,255,255,0.85)' }}>
                Contactez-nous pour discuter de vos besoins et obtenir un devis personnalisé.
              </p>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="inline-block">
                <Button
                  variant="ghost"
                  size="lg"
                  className="group relative overflow-hidden !bg-white hover:!bg-white shadow-xl"
                  style={{ color: '#0e7490' }}
                >
                  {/* Effet de balayage lumineux au survol */}
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#0e7490]/10 to-transparent" />
                  <span
                    style={{ color: '#0e7490' }}
                    className="relative inline-flex items-center gap-2 font-semibold"
                  >
                    Contactez-nous
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </span>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Bordure zigzag basse — retour vers le Footer */}
          <div
            className="absolute bottom-0 inset-x-0 h-6 translate-y-full"
            style={{
              backgroundColor: '#0e7490',
              clipPath:
                'polygon(0% 0%, 6.66% 100%, 13.33% 0%, 20% 100%, 26.66% 0%, 33.33% 100%, 40% 0%, 46.66% 100%, 53.33% 0%, 60% 100%, 66.66% 0%, 73.33% 100%, 80% 0%, 86.66% 100%, 93.33% 0%, 100% 100%, 100% 0%, 0% 0%)',
            }}
          />
        </section>
      </main>
      <Footer />
    </>
  );
}