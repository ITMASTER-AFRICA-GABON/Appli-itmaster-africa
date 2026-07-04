'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { values, team } from '@/data/about';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 bg-[var(--bg-primary)]">
          {/* Fond épuré : 2 halos + une grille de points discrète, plutôt que 4 calques superposés */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -top-24 left-8 h-72 w-72 rounded-full bg-[#0891b2]/15 blur-3xl" />
            <div className="absolute top-10 right-0 h-80 w-80 rounded-full bg-[#16a34a]/12 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
                backgroundSize: '28px 28px',
                color: '#0891b2',
              }}
            />
          </div>

          <div className="container-custom mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-gray-200/70 bg-white/70 dark:bg-black/20 px-4 py-2 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-[#16a34a] animate-float" />
                <span className="text-sm font-semibold text-[#0e7490] dark:text-[#67e8f9]">
                  Innovation • Formation • Transformation
                </span>
              </div>

              <h1 className="mt-6 text-4xl md:text-5xl font-heading font-bold tracking-tight text-[var(--text-primary)]">
                À propos de <span className="text-[#0891b2]">ITMASTER AFRICA</span>
              </h1>

              <p className="mt-5 text-xl leading-relaxed text-gray-600 dark:text-gray-300 max-w-2xl">
                Nous sommes une entreprise dédiée à la transformation digitale en Afrique.
                Notre mission : rendre les technologies accessibles, durables et utiles.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button variant="primary" className="w-full sm:w-auto">
                  En savoir plus
                </Button>
                <a
                  href="#valeurs"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg border border-gray-200/70 bg-white/60 dark:bg-black/20 px-6 py-3 font-semibold text-[#0e7490] dark:text-[#67e8f9] hover:bg-[#ecfeff] dark:hover:bg-white/10 transition-colors"
                >
                  Découvrir nos valeurs
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Histoire Section */}
        <section className="section-padding">
          <div className="container-custom mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-heading font-bold text-[var(--text-primary)]">
                  Notre <span className="text-[#0891b2]">Histoire</span>
                </h2>

                {/* Paragraphes courts, un thème par bloc, avec une puce d'accent pour repère visuel */}
                <div className="space-y-5">
                  <div className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#16a34a]" />
                    <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                      ITMASTER AFRICA est née en{' '}
                      <span className="font-semibold text-[var(--text-primary)]">2020</span>, de la
                      volonté de créer un pont entre les talents africains et les technologies de
                      pointe.
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#16a34a]" />
                    <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                      Notre mission : former et accompagner les jeunes vers l'excellence numérique,
                      grâce à un accompagnement concret et personnalisé.
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#16a34a]" />
                    <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                      Aujourd'hui, nous avons accompagné plus de{' '}
                      <span className="font-semibold text-[var(--text-primary)]">150 projets</span> et
                      formé des centaines d'étudiants à travers l'Afrique — avec un même engagement :
                      innovation, qualité et impact mesurable.
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <Button variant="accent" className="w-full sm:w-auto">
                    Nos engagements
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, amount: 0.4 }}
                className="relative overflow-hidden rounded-3xl p-8 bg-[#0891b2] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
              >
                <div className="absolute inset-0 -z-10">
                  <div className="absolute -top-24 -left-16 h-64 w-64 rounded-full bg-white/15 blur-2xl" />
                  <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-[#16a34a]/20 blur-2xl" />
                </div>

                <div className="grid grid-cols-2 gap-6 relative">
                  {[
                    { k: '150+', t: 'Projets réalisés' },
                    { k: '98%', t: 'Clients satisfaits' },
                    { k: '5+', t: "Pays d'Afrique" },
                    { k: '100+', t: 'Étudiants formés' },
                  ].map((s, idx) => (
                    <motion.div
                      key={s.k}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.06, duration: 0.35 }}
                      viewport={{ once: true }}
                      className="text-center"
                    >
                      <div className="text-4xl font-bold tracking-tight">{s.k}</div>
                      <div className="text-sm text-white/85">{s.t}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Valeurs Section — fond et cartes figés en blanc, couleurs de texte en style inline
            (identique à la logique appliquée sur la section Équipe). */}
        <section id="valeurs" className="section-padding bg-white" style={{ colorScheme: 'light' }}>
          <div className="container-custom mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-14"
            >
              <h2
                className="text-3xl md:text-4xl font-heading font-bold"
                style={{ color: '#111827' }}
              >
                Nos <span style={{ color: '#0891b2' }}>Valeurs</span>
              </h2>
              <p className="mt-4" style={{ color: '#4b5563' }}>
                Ce qui nous anime au quotidien et ce qui nous distingue.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08, duration: 0.5, ease: 'easeOut' }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10 }}
                    className="group relative rounded-2xl border shadow-md p-6 text-center overflow-hidden transition-shadow duration-300 hover:shadow-2xl hover:shadow-[#0891b2]/15"
                    style={{ backgroundColor: '#ffffff', borderColor: '#e5e7eb' }}
                  >
                    {/* Halo doux qui apparaît derrière l'icône au survol */}
                    <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-28 w-28 rounded-full bg-[#16a34a]/0 group-hover:bg-[#16a34a]/15 blur-2xl transition-colors duration-500" />

                    {/* Liseré d'accent qui glisse au survol, comme sur les cartes Équipe */}
                    <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0891b2] to-[#16a34a] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 6 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                      className="relative w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md"
                      style={{ backgroundColor: '#16a34a', color: '#ffffff' }}
                    >
                      <Icon className="w-8 h-8" />
                    </motion.div>

                    <h3
                      className="text-xl font-heading font-bold mb-2"
                      style={{ color: '#111827' }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: '#4b5563' }}>
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Équipe Section — fond et cartes figés en blanc, couleurs de texte en style inline
            (donc impossibles à écraser par une règle globale liée au dark mode). */}
        <section className="section-padding bg-white" style={{ colorScheme: 'light' }}>
          <div className="container-custom mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <h2
                className="text-3xl md:text-4xl font-heading font-bold"
                style={{ color: '#111827' }}
              >
                Notre <span style={{ color: '#0891b2' }}>Équipe</span>
              </h2>
              <p className="mt-4" style={{ color: '#4b5563' }}>
                Des experts passionnés à votre service.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.5, ease: 'easeOut' }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8 }}
                  className="group relative rounded-2xl border shadow-md p-6 text-center overflow-hidden transition-shadow duration-300 hover:shadow-2xl hover:shadow-[#0891b2]/10"
                  style={{ backgroundColor: '#ffffff', borderColor: '#e5e7eb' }}
                >
                  {/* Liseré d'accent qui apparaît au survol */}
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0891b2] to-[#16a34a] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                  <motion.div
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.3 }}
                    className="mx-auto mb-4 w-32 h-32"
                  >
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={`Photo de ${member.name}`}
                        width={128}
                        height={128}
                        className="w-32 h-32 rounded-full object-cover ring-4 ring-[#0891b2]/20 group-hover:ring-[#0891b2]/40 transition-all duration-300"
                      />
                    ) : (
                      <div className="w-32 h-32 rounded-full bg-[#16a34a] flex items-center justify-center text-white text-4xl font-bold shadow-inner">
                        {member.name.charAt(0)}
                      </div>
                    )}
                  </motion.div>

                  <h3 className="text-xl font-heading font-bold" style={{ color: '#111827' }}>
                    {member.name}
                  </h3>
                  <p className="font-medium mt-1" style={{ color: '#0e7490' }}>
                    {member.role}
                  </p>
                  <p className="text-sm mt-3 leading-relaxed" style={{ color: '#4b5563' }}>
                    {member.bio}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}