'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';

/* ------------------------------------------------------------------ */
/* Icônes SVG inline (typées correctement : className + style)         */
/* ------------------------------------------------------------------ */

type IconProps = {
  className?: string;
  style?: React.CSSProperties;
};

const MailIcon = ({ className = 'w-4 h-4', style }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const PhoneIcon = ({ className = 'w-4 h-4', style }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MapPinIcon = ({ className = 'w-4 h-4', style }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ClockIcon = ({ className = 'w-4 h-4', style }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const UserIcon = ({ className = 'w-4 h-4', style }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const SubjectIcon = ({ className = 'w-4 h-4', style }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const SendIcon = ({ className = 'w-4 h-4', style }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
    <path d="M22 2L11 13" />
    <path d="M22 2L15 22L11 13L2 9L22 2Z" />
  </svg>
);

const ChevronIcon = ({ className = 'w-4 h-4', style }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const WhatsAppIcon = ({ className = 'w-6 h-6', style }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} style={style}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.87 9.87 0 0 0 4.75 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.02c-.24.68-1.4 1.3-1.93 1.38-.52.08-1.06.11-3.03-.63-2.55-.98-4.2-3.55-4.33-3.72-.13-.17-1.03-1.37-1.03-2.62 0-1.24.65-1.85.88-2.1.23-.25.5-.31.67-.31.17 0 .34 0 .49.01.16.01.37-.06.58.44.24.58.8 1.99.87 2.14.07.15.11.32.02.5-.09.19-.14.3-.28.46-.14.16-.29.36-.42.48-.14.13-.28.28-.12.55.16.27.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.21 1.37.27.14.43.11.6-.07.16-.18.68-.79.87-1.06.18-.27.36-.22.6-.13.24.09 1.55.73 1.82.86.27.14.44.2.51.31.07.12.07.66-.17 1.34Z" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Données                                                             */
/* ------------------------------------------------------------------ */

const contactInfo = [
  {
    icon: MapPinIcon,
    title: 'Adresse',
    lines: ['Libreville, Gabon'],
  },
  {
    icon: PhoneIcon,
    title: 'Téléphone',
    lines: [{ text: '065518776', href: 'tel:065518776' }],
  },
  {
    icon: MailIcon,
    title: 'Email',
    lines: [{ text: 'contact@itmaster-africa.com', href: 'mailto:contact@itmaster-africa.com' }],
  },
  {
    icon: ClockIcon,
    title: 'Horaires',
    lines: ['Lun - Ven : 8h - 18h', 'Sam : 9h - 13h'],
  },
];

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputBaseStyle: React.CSSProperties = {
    borderColor: '#e5e7eb',
    color: '#111827',
    backgroundColor: '#f9fafb',
  };

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Header — cohérent avec la page Services */}
        <section
          className="relative overflow-hidden py-24"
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
                  Parlons de votre projet
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
                Contactez-<span style={{ color: '#22d3ee' }}>nous</span>
              </h1>
              <p className="text-xl" style={{ color: 'rgba(255,255,255,0.75)' }}>
                Nous sommes à votre écoute. N'hésitez pas à nous contacter pour toute question ou
                projet.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contenu principal */}
        <section className="section-padding" style={{ backgroundColor: '#f8fafc', colorScheme: 'light' }}>
          <div className="container-custom mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Colonne infos de contact */}
              <div className="lg:col-span-1 space-y-5">
                {contactInfo.map((info, idx) => {
                  const Icon = info.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -4 }}
                      className="group relative rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
                      style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb' }}
                    >
                      <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#0891b2] to-[#16a34a] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300" />
                      <div className="flex items-center gap-4">
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: -6 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                          className="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm shrink-0"
                          style={{ backgroundColor: '#0891b2', color: '#ffffff' }}
                        >
                          <Icon className="w-6 h-6" />
                        </motion.div>
                        <div>
                          <h3 className="font-heading font-bold mb-0.5" style={{ color: '#111827' }}>
                            {info.title}
                          </h3>
                          {info.lines.map((line, lidx) =>
                            typeof line === 'string' ? (
                              <p key={lidx} className="text-sm" style={{ color: '#6b7280' }}>
                                {line}
                              </p>
                            ) : (
                              <a
                                key={lidx}
                                href={line.href}
                                target={line.href.startsWith('http') ? '_blank' : undefined}
                                rel={line.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                className="block text-sm transition-colors"
                                style={{ color: '#6b7280' }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = '#0891b2')}
                                onMouseLeave={(e) => (e.currentTarget.style.color = '#6b7280')}
                              >
                                {line.text}
                              </a>
                            )
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

                {/* Carte WhatsApp mise en avant */}
                <motion.a
                  href="https://wa.me/065518776"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="flex items-center gap-4 rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300"
                  style={{ backgroundColor: '#16a34a', color: '#ffffff' }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: 'rgba(255,255,255,0.18)' }}
                  >
                    <WhatsAppIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold mb-0.5">Discuter sur WhatsApp</h3>
                    <p className="text-sm" style={{ color: 'rgba(255,255,255,0.85)' }}>
                      Réponse rapide, 7j/7
                    </p>
                  </div>
                </motion.a>
              </div>

              {/* Formulaire */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="lg:col-span-2 relative rounded-2xl shadow-lg p-8 overflow-hidden"
                style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb' }}
              >
                <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0891b2] to-[#16a34a]" />

                <h2 className="text-2xl font-heading font-bold mb-1" style={{ color: '#111827' }}>
                  Envoyez-nous un message
                </h2>
                <p className="text-sm mb-6" style={{ color: '#6b7280' }}>
                  Remplissez le formulaire ci-dessous, nous vous répondons sous 24h.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>
                        Nom complet *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center justify-center pointer-events-none" style={{ width: '44px' }}>
                          <UserIcon className="w-4 h-4" style={{ color: '#9ca3af' }} />
                        </div>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-shadow"
                          style={{ ...inputBaseStyle, paddingLeft: '44px', paddingRight: '16px', ['--tw-ring-color' as any]: '#0891b2' }}
                          placeholder="Votre nom"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>
                        Email *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center justify-center pointer-events-none" style={{ width: '44px' }}>
                          <MailIcon className="w-4 h-4" style={{ color: '#9ca3af' }} />
                        </div>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-shadow"
                          style={{ ...inputBaseStyle, paddingLeft: '44px', paddingRight: '16px', ['--tw-ring-color' as any]: '#0891b2' }}
                          placeholder="vous@example.com"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>
                        Téléphone
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center justify-center pointer-events-none" style={{ width: '44px' }}>
                          <PhoneIcon className="w-4 h-4" style={{ color: '#9ca3af' }} />
                        </div>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-shadow"
                          style={{ ...inputBaseStyle, paddingLeft: '44px', paddingRight: '16px', ['--tw-ring-color' as any]: '#0891b2' }}
                          placeholder="06 XX XX XX"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>
                        Sujet
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center justify-center pointer-events-none z-10" style={{ width: '44px' }}>
                          <SubjectIcon className="w-4 h-4" style={{ color: '#9ca3af' }} />
                        </div>
                        <select
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-shadow appearance-none cursor-pointer"
                          style={{ ...inputBaseStyle, paddingLeft: '44px', paddingRight: '40px', ['--tw-ring-color' as any]: '#0891b2' }}
                        >
                          <option value="">Sélectionnez un sujet</option>
                          <option value="developpement">Développement</option>
                          <option value="formation">Formation</option>
                          <option value="accompagnement">Accompagnement scolaire</option>
                          <option value="autre">Autre</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3.5 pointer-events-none">
                          <ChevronIcon className="w-4 h-4" style={{ color: '#9ca3af' }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-shadow resize-none"
                      style={{ ...inputBaseStyle, ['--tw-ring-color' as any]: '#0891b2' }}
                      placeholder="Décrivez votre projet ou votre demande..."
                    />
                  </div>

                  {/* Messages de statut animés */}
                  <AnimatePresence mode="wait">
                    {status === 'success' && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="rounded-lg px-4 py-3 text-sm font-medium"
                        style={{ backgroundColor: '#dcfce7', color: '#166534' }}
                      >
                        ✅ Message envoyé avec succès ! Nous vous répondrons rapidement.
                      </motion.div>
                    )}
                    {status === 'error' && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="rounded-lg px-4 py-3 text-sm font-medium"
                        style={{ backgroundColor: '#fee2e2', color: '#991b1b' }}
                      >
                        ❌ Une erreur est survenue lors de l'envoi. Veuillez réessayer.
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      type="submit"
                      loading={status === 'loading'}
                      className="w-full !bg-[#0891b2] hover:!bg-[#0e7490] !text-white !border-0 shadow-md"
                      style={{ color: '#ffffff' }}
                    >
                      <span
                        style={{ color: '#ffffff' }}
                        className="inline-flex items-center justify-center gap-2 font-semibold"
                      >
                        <SendIcon className="w-4 h-4" />
                        Envoyer le message
                      </span>
                    </Button>
                  </motion.div>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}