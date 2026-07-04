'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Smartphone } from 'lucide-react';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';

// ✅ Icônes en SVG pur (indépendantes de la version de lucide-react installée)
const GithubIcon = ({ className = 'w-5 h-5' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.387.6.113.82-.26.82-.58 0-.287-.01-1.05-.015-2.06-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.838 1.237 1.838 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.306.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.123-.3-.535-1.52.117-3.16 0 0 1.008-.322 3.3 1.23.96-.267 1.98-.4 3-.4s2.04.133 3 .4c2.292-1.552 3.3-1.23 3.3-1.23.653 1.64.24 2.86.118 3.16.768.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.62-5.476 5.92.43.37.824 1.102.824 2.22 0 1.602-.015 2.894-.015 3.287 0 .322.216.698.825.58 4.765-1.588 8.2-6.086 8.2-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const ExternalLinkIcon = ({ className = 'w-5 h-5' }) => (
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
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const StarIcon = ({ className = 'w-4 h-4' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const projects = [
  {
    id: 1,
    title: 'E-commerce Dakar Market',
    description: 'Plateforme de vente en ligne pour les artisans et commerçants locaux',
    category: 'Web',
    technologies: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind CSS'],
    link: '#',
    github: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'Application Mobile Santé+',
    description: 'Application de suivi médical pour les cliniques et patients',
    category: 'Mobile',
    technologies: ['React Native', 'Node.js', 'Firebase'],
    link: '#',
    github: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'Plateforme E-learning EduTech',
    description: 'Plateforme de formation en ligne pour les écoles et universités',
    category: 'Web',
    technologies: ['Next.js', 'Prisma', 'Tailwind CSS', 'WebRTC'],
    link: '#',
    github: '#',
    featured: false,
  },
  {
    id: 4,
    title: 'Application de Gestion Hôtelière',
    description: "Solution complète de gestion pour l'industrie hôtelière",
    category: 'Web',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redux'],
    link: '#',
    github: '#',
    featured: false,
  },
  {
    id: 5,
    title: 'Application de Livraison FoodNow',
    description: 'Plateforme de commande et livraison de repas en ligne',
    category: 'Mobile',
    technologies: ['Flutter', 'Firebase', 'Node.js'],
    link: '#',
    github: '#',
    featured: false,
  },
  {
    id: 6,
    title: 'Site Vitrine ITMASTER-AFRICA',
    description: 'Site web moderne avec animations fluides et design responsive',
    category: 'Web',
    technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    link: '#',
    github: '#',
    featured: false,
  },
];

const categories = ['Tous', 'Web', 'Mobile'];

// Icône + teinte associées à chaque catégorie, pour l'illustration des cards
const categoryStyle: Record<string, { icon: typeof Code; color: string }> = {
  Web: { icon: Code, color: '#0891b2' },
  Mobile: { icon: Smartphone, color: '#16a34a' },
};

export default function RealisationsPage() {
  const [activeCategory, setActiveCategory] = useState('Tous');

  const filteredProjects =
    activeCategory === 'Tous' ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Header */}
        <section
          className="relative overflow-hidden py-20"
          style={{ backgroundColor: '#0f172a', color: '#ffffff' }}
        >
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
                  Notre portfolio
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
                Nos <span style={{ color: '#22d3ee' }}>Réalisations</span>
              </h1>
              <p className="text-xl" style={{ color: 'rgba(255,255,255,0.75)' }}>
                Découvrez quelques-uns de nos projets les plus marquants.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filtres + grille */}
        <section className="section-padding" style={{ backgroundColor: '#f8fafc', colorScheme: 'light' }}>
          <div className="container-custom mx-auto px-4">
            {/* Filtres avec indicateur animé qui glisse entre les boutons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="flex flex-wrap gap-3 mb-12"
            >
              {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className="relative px-6 py-2.5 rounded-full font-medium text-sm transition-colors duration-200"
                    style={{
                      color: isActive ? '#ffffff' : '#374151',
                      backgroundColor: isActive ? 'transparent' : '#ffffff',
                      border: isActive ? 'none' : '1px solid #e5e7eb',
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeCategoryPill"
                        className="absolute inset-0 rounded-full -z-10"
                        style={{ backgroundColor: '#0891b2' }}
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                    {category}
                  </button>
                );
              })}
            </motion.div>

            <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => {
                  const { icon: CategoryIcon, color } = categoryStyle[project.category] ?? categoryStyle.Web;
                  return (
                    <motion.div
                      layout
                      key={project.id}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: index * 0.06, duration: 0.4, ease: 'easeOut' }}
                      whileHover={{ y: -8 }}
                      className="group relative rounded-2xl shadow-md hover:shadow-2xl hover:shadow-[#0891b2]/15 transition-shadow duration-300 overflow-hidden"
                      style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb' }}
                    >
                      {/* Illustration */}
                      <div
                        className="relative h-44 flex items-center justify-center overflow-hidden"
                        style={{ backgroundColor: `${color}12` }}
                      >
                        <CategoryIcon
                          className="w-20 h-20 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
                          style={{ color: `${color}55` }}
                        />

                        {project.featured && (
                          <span
                            className="absolute top-4 right-4 inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full shadow-sm"
                            style={{ backgroundColor: '#fbbf24', color: '#78350f' }}
                          >
                            <StarIcon className="w-3 h-3" />
                            Vedette
                          </span>
                        )}

                        {/* Overlay au survol avec les liens, en verre dépoli */}
                        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm bg-black/30">
                          <motion.a
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Voir le projet"
                            className="w-11 h-11 rounded-full flex items-center justify-center shadow-lg"
                            style={{ backgroundColor: '#ffffff', color: '#111827' }}
                          >
                            <ExternalLinkIcon className="w-4.5 h-4.5" />
                          </motion.a>
                          <motion.a
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Voir le code source"
                            className="w-11 h-11 rounded-full flex items-center justify-center shadow-lg"
                            style={{ backgroundColor: '#ffffff', color: '#111827' }}
                          >
                            <GithubIcon className="w-4.5 h-4.5" />
                          </motion.a>
                        </div>

                        {/* Liseré d'accent, cohérent avec le reste du site */}
                        <span
                          className="absolute inset-x-0 bottom-0 h-1 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                          style={{ backgroundColor: color }}
                        />
                      </div>

                      <div className="p-6">
                        <span
                          className="text-xs font-bold uppercase tracking-wider"
                          style={{ color }}
                        >
                          {project.category}
                        </span>
                        <h3 className="text-xl font-heading font-bold mt-1.5 mb-2" style={{ color: '#111827' }}>
                          {project.title}
                        </h3>
                        <p className="text-sm mb-4 leading-relaxed" style={{ color: '#4b5563' }}>
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, idx) => (
                            <span
                              key={idx}
                              className="text-xs font-medium px-2.5 py-1 rounded-full"
                              style={{ backgroundColor: '#f1f5f9', color: '#334155' }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>

            {filteredProjects.length === 0 && (
              <p className="text-center py-16" style={{ color: '#6b7280' }}>
                Aucun projet dans cette catégorie pour le moment.
              </p>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}