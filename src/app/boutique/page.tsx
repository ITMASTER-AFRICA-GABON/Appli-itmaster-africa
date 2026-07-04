'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';

const ConstructionIcon = ({ className = 'w-9 h-9' }: { className?: string }) => (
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
    <path d="M14 2l7 7" />
    <path d="M19 5l-9 9" />
    <path d="M10 14l-6 6" />
    <path d="M6 14l4 4" />
    <path d="M4 20h6" />
  </svg>
);

const CheckIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const MailIcon = ({ className = 'w-5 h-5' }) => (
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
    <path d="M4 4h16v16H4z" opacity="0" />
    <path d="M22 6l-10 7L2 6" />
    <path d="M2 6h20v12H2z" />
  </svg>
);

const steps = [
  { label: 'Conception & maquettes', status: 'done' as const },
  { label: 'Développement de la boutique', status: 'active' as const },
  { label: 'Intégration des paiements', status: 'pending' as const },
  { label: 'Tests & lancement', status: 'pending' as const },
];

const PROGRESS = 45; // %

export default function BoutiquePage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // 🔧 À connecter à votre service d'emailing (Resend, Mailtrap, etc.)
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Header */}
        <section className="relative overflow-hidden py-20" style={{ backgroundColor: '#0f172a', color: '#ffffff' }}>
          <div className="pointer-events-none absolute inset-0 -z-0">
            <div className="absolute -top-24 -left-10 h-80 w-80 rounded-full bg-[#16a34a]/20 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#0891b2]/20 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
                backgroundSize: '26px 26px',
              }}
            />

            {/* Icônes d'outils flottantes, en écho au thème "chantier" */}
            <motion.span
              className="absolute top-16 right-[18%] text-3xl opacity-20"
              animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              🔧
            </motion.span>
            <motion.span
              className="absolute bottom-20 left-[15%] text-3xl opacity-20"
              animate={{ y: [0, 14, 0], rotate: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              🛠️
            </motion.span>
          </div>

          <div className="container-custom mx-auto px-4 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto text-center"
            >
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
                className="relative w-20 h-20 mx-auto mb-6"
              >
                {/* Anneau qui pulse derrière l'icône */}
                <span
                  className="absolute inset-0 rounded-2xl animate-ping opacity-40"
                  style={{ backgroundColor: '#16a34a' }}
                />
                <div
                  className="relative w-20 h-20 rounded-2xl flex items-center justify-center border"
                  style={{ backgroundColor: 'rgba(22,163,74,0.15)', borderColor: 'rgba(22,163,74,0.4)', color: '#4ade80' }}
                >
                  <ConstructionIcon className="w-9 h-9"  />
                </div>
              </motion.div>

              <p className="text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: '#4ade80' }}>
                Bientôt disponible
              </p>
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
                La boutique est en cours de réalisation
              </h1>
              <p className="text-lg" style={{ color: 'rgba(255,255,255,0.75)' }}>
                Nous travaillons activement sur la boutique. Revenez bientôt pour découvrir nos
                produits et services.
              </p>

              {/* Barre de progression indéterminée, plus dynamique qu'un simple spinner */}
              <div className="mt-10 max-w-sm mx-auto">
                <div
                  className="h-2 rounded-full overflow-hidden"
                  style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                >
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: 'linear-gradient(90deg, #0891b2, #16a34a)' }}
                    initial={{ width: '20%', x: '-100%' }}
                    animate={{ x: ['-20%', '120%'] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>
                <p className="mt-3 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  Merci pour votre patience — ça avance !
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Statut détaillé */}
        <section className="section-padding" style={{ backgroundColor: '#f8fafc', colorScheme: 'light' }}>
          <div className="container-custom mx-auto px-4">
            <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto items-start">
              {/* Carte de progression */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-3 rounded-2xl shadow-lg p-8"
                style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb' }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-heading font-bold" style={{ color: '#111827' }}>
                    Statut du projet
                  </h2>
                  <span className="text-2xl font-bold" style={{ color: '#0891b2' }}>
                    {PROGRESS}%
                  </span>
                </div>

                <div className="h-2 rounded-full overflow-hidden mb-8" style={{ backgroundColor: '#e5e7eb' }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: 'linear-gradient(90deg, #0891b2, #16a34a)' }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${PROGRESS}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                  />
                </div>

                <ul className="space-y-5">
                  {steps.map((step, idx) => (
                    <motion.li
                      key={step.label}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + idx * 0.1, duration: 0.4 }}
                      className="flex items-center gap-4"
                    >
                      <span
                        className="relative w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor:
                            step.status === 'done'
                              ? '#dcfce7'
                              : step.status === 'active'
                              ? 'rgba(8,145,178,0.12)'
                              : '#f1f5f9',
                          color:
                            step.status === 'done' ? '#16a34a' : step.status === 'active' ? '#0891b2' : '#9ca3af',
                        }}
                      >
                        {step.status === 'active' && (
                          <span
                            className="absolute inset-0 rounded-full animate-ping opacity-50"
                            style={{ backgroundColor: '#0891b2' }}
                          />
                        )}
                        {step.status === 'done' ? (
                          <CheckIcon className="w-4 h-4" />
                        ) : (
                          <span className="relative text-xs font-bold">{idx + 1}</span>
                        )}
                      </span>
                      <span
                        className="text-sm font-medium"
                        style={{
                          color: step.status === 'pending' ? '#9ca3af' : '#111827',
                        }}
                      >
                        {step.label}
                        {step.status === 'active' && (
                          <span className="ml-2 text-xs font-semibold" style={{ color: '#0891b2' }}>
                            en cours
                          </span>
                        )}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Formulaire de notification */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="lg:col-span-2 rounded-2xl shadow-lg p-8 text-center"
                style={{ backgroundColor: '#0891b2', color: '#ffffff' }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
                >
                  <MailIcon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-heading font-bold mb-2">Soyez prévenu du lancement</h3>
                <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.85)' }}>
                  Laissez votre email, on vous écrit dès l'ouverture de la boutique.
                </p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center justify-center gap-2 rounded-lg py-3 px-4"
                    style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
                  >
                    <CheckIcon className="w-4 h-4" />
                    <span className="text-sm font-medium">Merci, c'est noté !</span>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vous@exemple.com"
                      className="w-full rounded-lg px-4 py-2.5 text-sm outline-none"
                      style={{ backgroundColor: '#ffffff', color: '#111827' }}
                    />
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full rounded-lg py-2.5 text-sm font-semibold"
                      style={{ backgroundColor: '#111827', color: '#ffffff' }}
                    >
                      Me prévenir
                    </motion.button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}