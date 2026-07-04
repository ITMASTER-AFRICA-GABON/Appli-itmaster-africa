'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

// Zigzag CSS pur en clip-path (en %, donc responsive nativement — pas de
// distortion comme avec un SVG preserveAspectRatio="none").
const zigzagTop =
  'polygon(0% 100%, 6.66% 0%, 13.33% 100%, 20% 0%, 26.66% 100%, 33.33% 0%, 40% 100%, 46.66% 0%, 53.33% 100%, 60% 0%, 66.66% 100%, 73.33% 0%, 80% 100%, 86.66% 0%, 93.33% 100%, 100% 0%, 100% 100%, 0% 100%)';

const zigzagBottom =
  'polygon(0% 0%, 6.66% 100%, 13.33% 0%, 20% 100%, 26.66% 0%, 33.33% 100%, 40% 0%, 46.66% 100%, 53.33% 0%, 60% 100%, 66.66% 0%, 73.33% 100%, 80% 0%, 86.66% 100%, 93.33% 0%, 100% 100%, 100% 0%, 0% 0%)';

export const CTA = () => {
  return (
    <section className="relative" style={{ backgroundColor: '#0891b2' }}>
      {/* Bordure zigzag haute — mordant sur la section blanche au-dessus */}
      <div
        className="absolute top-0 inset-x-0 h-6 -translate-y-full"
        style={{ backgroundColor: '#0891b2', clipPath: zigzagTop }}
      />

      {/* Halos + rayures diagonales animées, en écho au motif zigzag */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-10 left-1/5 h-72 w-72 rounded-full blur-3xl"
          style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}
        />
        <div
          className="absolute -bottom-10 right-1/5 h-64 w-64 rounded-full blur-3xl"
          style={{ backgroundColor: 'rgba(22,163,74,0.35)' }}
        />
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

      <div className="relative container-custom mx-auto px-4 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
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

          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
            Prêt à transformer votre projet ?
          </h2>
          <p className="text-lg mt-4 mb-8 leading-relaxed" style={{ color: 'rgba(255,255,255,0.9)' }}>
            Contactez-nous dès maintenant pour discuter de vos besoins et obtenir un devis
            personnalisé.
          </p>

          <Link href="/devis">
            <motion.div
              className="inline-block"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              <Button
                variant="outline"
                size="lg"
                className="group relative overflow-hidden !bg-white !text-[#0891b2] !border-white hover:!bg-white shadow-xl"
              >
                {/* Effet de balayage lumineux au survol */}
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#0891b2]/10 to-transparent" />
                <span className="relative inline-flex items-center gap-2" style={{ color: '#0891b2' }}>
                  Demander un devis
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                </span>
              </Button>
            </motion.div>
          </Link>
        </motion.div>
      </div>

      {/* Bordure zigzag basse — retour vers la section suivante */}
      <div
        className="absolute bottom-0 inset-x-0 h-6 translate-y-full"
        style={{ backgroundColor: '#0891b2', clipPath: zigzagBottom }}
      />
    </section>
  );
};