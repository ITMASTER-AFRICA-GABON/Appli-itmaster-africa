'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Zap } from 'lucide-react';
import Link from 'next/link';
import { ImageCarousel } from '../ImageCarousel';

// ✅ Icône Sparkles en SVG pur (ne dépend pas de lucide-react, au cas où
// la version installée n'exporte pas cette icône)
const SparklesIcon = ({ className = 'w-5 h-5' }) => (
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
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
  </svg>
);

const stats = [
  { value: '150+', label: 'Projets réalisés' },
  { value: '98%', label: 'Clients satisfaits' },
  { value: '5+', label: "Pays d'Afrique" },
];

export const Hero = () => {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: '#083344' }} // fond plat, pas de dégradé — cohérent avec la note d'origine
    >
      {/* Halos de marque + grille de points, toujours des à-plats, pas de gradient sur le fond */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div
          className="absolute top-0 left-0 w-96 h-96 rounded-full filter blur-3xl animate-float"
          style={{ backgroundColor: '#0891b2' }}
        />
        <div
          className="absolute bottom-0 right-0 w-96 h-96 rounded-full filter blur-3xl animate-float"
          style={{ backgroundColor: '#16a34a', animationDelay: '1s' }}
        />
      </div>
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#67e8f9 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      <div className="container-custom relative z-10 mx-auto px-4 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center space-x-2 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border"
              style={{ backgroundColor: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.15)' }}
            >
              <Zap className="w-4 h-4" style={{ color: '#4ade80' }} />
              <span className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.85)' }}>
                Innovation & Excellence Digitale
              </span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
              Transformez vos idées en
              <span className="block mt-2" style={{ color: '#4ade80' }}>
                solutions digitales
              </span>
            </h1>

            <p
              className="text-lg mb-8 max-w-lg leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.75)' }}
            >
              ITMASTER AFRICA vous accompagne dans votre transformation numérique avec des
              solutions innovantes, des formations de qualité et un accompagnement personnalisé.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/devis">
                <Button size="lg" variant="primary" className="group shadow-lg shadow-[#0891b2]/30">
                  Démarrer un projet
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/boutique">
                <Button
                  size="lg"
                  variant="outline"
                  className="!border-white/30 !text-white hover:!bg-white/10"
                >
                  
                  Boutique en ligne
                </Button>
              </Link>
            </div>

            <div
              className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t"
              style={{ borderColor: 'rgba(255,255,255,0.1)' }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -1 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Halo derrière le carousel pour lui donner du relief */}
            <div
              className="absolute -inset-4 rounded-[2rem] blur-2xl opacity-40 pointer-events-none"
              style={{ background: 'linear-gradient(135deg, #0891b2, #16a34a)' }}
            />

            <div
              className="relative w-full h-[400px] lg:h-[500px] rounded-2xl p-2 shadow-2xl"
              style={{ backgroundColor: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.12)' }}
            >
              <ImageCarousel />
            </div>

            {/* Badge flottant, pour un rendu plus premium */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              whileHover={{ y: -4 }}
              className="absolute -bottom-6 -left-6 hidden md:flex items-center gap-3 rounded-2xl px-5 py-4 shadow-xl"
              style={{ backgroundColor: '#ffffff' }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#16a34a', color: '#ffffff' }}
              >
                <SparklesIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold" style={{ color: '#111827' }}>
                  150+ projets livrés
                </div>
                <div className="text-xs" style={{ color: '#6b7280' }}>
                  À travers l'Afrique
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};