'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

// --- Icônes SVG (remplace lucide-react) ---
type IconProps = { size?: number; className?: string };

const Code2 = ({ size = 20, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m18 16 4-4-4-4" /><path d="m6 8-4 4 4 4" /><path d="m14.5 4-5 16" />
  </svg>
);

const Smartphone = ({ size = 20, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><path d="M12 18h.01" />
  </svg>
);

const Monitor = ({ size = 20, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 17v4" />
  </svg>
);

const ShoppingCart = ({ size = 20, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" />
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
  </svg>
);

const GraduationCap = ({ size = 20, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 10 12 5 2 10l10 5 10-5Z" /><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
  </svg>
);

const BookOpen = ({ size = 20, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2Z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7Z" />
  </svg>
);

const Sparkles = ({ size = 20, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
  </svg>
);

const Upload = ({ size = 20, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="M17 8l-5-5-5 5" /><path d="M12 3v12" />
  </svg>
);

const XIcon = ({ size = 20, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 6 6 18" /><path d="m6 6 12 12" />
  </svg>
);

const FileText = ({ size = 20, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2Z" />
    <path d="M14 2v6h6" /><path d="M16 13H8" /><path d="M16 17H8" /><path d="M10 9H8" />
  </svg>
);

const ArrowLeft = ({ size = 20, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m12 19-7-7 7-7" /><path d="M19 12H5" />
  </svg>
);

const ArrowRight = ({ size = 20, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
  </svg>
);

const CheckCircle2 = ({ size = 20, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" />
  </svg>
);
// --- Fin des icônes ---

const SERVICE_OPTIONS = [
  { value: 'DEVELOPPEMENT_WEB', label: 'Développement Web', icon: Code2 },
  { value: 'DEVELOPPEMENT_MOBILE', label: 'Développement Mobile', icon: Smartphone },
  { value: 'DEVELOPPEMENT_DESKTOP', label: 'Développement Desktop', icon: Monitor },
  { value: 'E_COMMERCE', label: 'E-Commerce', icon: ShoppingCart },
  { value: 'FORMATION', label: 'Formation', icon: GraduationCap },
  { value: 'ACCOMPAGNEMENT_SCOLAIRE', label: 'Accompagnement Scolaire', icon: BookOpen },
  { value: 'AUTRE', label: 'Autre projet', icon: Sparkles },
];

const STEPS = [
  { id: 1, label: 'Contact' },
  { id: 2, label: 'Projet' },
  { id: 3, label: 'Budget' },
];

const formatFCFA = (value: number) =>
  new Intl.NumberFormat('fr-FR').format(value) + ' FCFA';

export default function DevisPage() {
  const { data: session } = useSession();
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    serviceType: '',
    description: '',
    budget: 500000,
    files: [] as File[],
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isDragging, setIsDragging] = useState(false);

  const update = (field: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validateStep = (current: number) => {
    const newErrors: Record<string, string> = {};
    if (current === 1) {
      if (!formData.clientName.trim()) newErrors.clientName = 'Le nom est requis';
      if (!formData.clientEmail.trim()) {
        newErrors.clientEmail = 'L\u2019email est requis';
      } else if (!/^\S+@\S+\.\S+$/.test(formData.clientEmail)) {
        newErrors.clientEmail = 'Email invalide';
      }
    }
    if (current === 2) {
      if (!formData.serviceType) newErrors.serviceType = 'Choisissez un service';
      if (!formData.description.trim()) newErrors.description = 'Décrivez votre projet';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    setDirection(1);
    setStep((s) => Math.min(s + 1, STEPS.length));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    update('files', [...formData.files, ...Array.from(fileList)]);
  };

  const removeFile = (index: number) => {
    update(
      'files',
      formData.files.filter((_, i) => i !== index)
    );
  };

  const handleSubmit = async () => {
    if (!validateStep(1) || !validateStep(2)) return;
    setLoading(true);
    try {
      const response = await fetch('/api/devis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          budget: formData.budget || undefined,
        }),
      });

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => router.push('/'), 3000);
      }
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative bg-primary-800 text-white py-20 overflow-hidden">
          <motion.div
            className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-3xl"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="container-custom mx-auto px-4 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
                Demander un <span className="brand-text">Devis</span>
              </h1>
              <p className="text-xl text-gray-300">
                Trois étapes, deux minutes. Décrivez votre projet et recevez une
                proposition personnalisée.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="section-padding bg-gray-50 dark:bg-gray-900">
          <div className="container-custom mx-auto px-4 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-8 md:p-10"
            >
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.1 }}
                      className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                      <motion.svg
                        className="w-10 h-10 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <motion.path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2.5"
                          d="M5 13l4 4L19 7"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.5, delay: 0.3 }}
                        />
                      </motion.svg>
                    </motion.div>
                    <h2 className="text-2xl font-heading font-bold mb-2">
                      Devis envoyé !
                    </h2>
                    <p className="text-gray-600">
                      Nous vous contacterons dans les plus brefs délais.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div key="form" exit={{ opacity: 0 }}>
                    {/* Progress bar */}
                    <div className="mb-10">
                      <div className="flex justify-between mb-3">
                        {STEPS.map((s) => (
                          <div
                            key={s.id}
                            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                              step >= s.id ? 'text-primary-700' : 'text-gray-400'
                            }`}
                          >
                            <span
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs border-2 transition-colors ${
                                step > s.id
                                  ? 'bg-primary-700 border-primary-700 text-white'
                                  : step === s.id
                                  ? 'border-primary-700 text-primary-700'
                                  : 'border-gray-300 text-gray-400'
                              }`}
                            >
                              {step > s.id ? '✓' : s.id}
                            </span>
                            <span className="hidden sm:inline">{s.label}</span>
                          </div>
                        ))}
                      </div>
                      <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-primary-700 rounded-full"
                          animate={{ width: `${(step / STEPS.length) * 100}%` }}
                          transition={{ duration: 0.4, ease: 'easeOut' }}
                        />
                      </div>
                    </div>

                    <AnimatePresence mode="wait" custom={direction}>
                      {/* Step 1 — Contact */}
                      {step === 1 && (
                        <motion.div
                          key="step1"
                          custom={direction}
                          variants={variants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.3 }}
                          className="space-y-5"
                        >
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Nom complet *
                            </label>
                            <input
                              type="text"
                              value={formData.clientName}
                              onChange={(e) => update('clientName', e.target.value)}
                              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors ${
                                errors.clientName ? 'border-red-400' : 'border-gray-300'
                              }`}
                              placeholder="Fransly Marie"
                            />
                            {errors.clientName && (
                              <p className="text-red-500 text-xs mt-1">{errors.clientName}</p>
                            )}
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Email *
                            </label>
                            <input
                              type="email"
                              value={formData.clientEmail}
                              onChange={(e) => update('clientEmail', e.target.value)}
                              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors ${
                                errors.clientEmail ? 'border-red-400' : 'border-gray-300'
                              }`}
                              placeholder="marie@example.com"
                            />
                            {errors.clientEmail && (
                              <p className="text-red-500 text-xs mt-1">{errors.clientEmail}</p>
                            )}
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Téléphone
                            </label>
                            <input
                              type="tel"
                              value={formData.clientPhone}
                              onChange={(e) => update('clientPhone', e.target.value)}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                              placeholder="06 705 65 67"
                            />
                          </div>
                        </motion.div>
                      )}

                      {/* Step 2 — Projet */}
                      {step === 2 && (
                        <motion.div
                          key="step2"
                          custom={direction}
                          variants={variants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.3 }}
                          className="space-y-5"
                        >
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-3">
                              Service souhaité *
                            </label>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                              {SERVICE_OPTIONS.map(({ value, label, icon: Icon }) => (
                                <button
                                  type="button"
                                  key={value}
                                  onClick={() => update('serviceType', value)}
                                  className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 text-xs font-medium text-center transition-all ${
                                    formData.serviceType === value
                                      ? 'border-primary-700 bg-primary-50 text-primary-800'
                                      : 'border-gray-200 text-gray-600 hover:border-primary-300 hover:bg-gray-50'
                                  }`}
                                >
                                  <Icon size={20} />
                                  {label}
                                </button>
                              ))}
                            </div>
                            {errors.serviceType && (
                              <p className="text-red-500 text-xs mt-2">{errors.serviceType}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Description du projet *
                            </label>
                            <textarea
                              value={formData.description}
                              onChange={(e) => update('description', e.target.value)}
                              rows={5}
                              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none transition-colors ${
                                errors.description ? 'border-red-400' : 'border-gray-300'
                              }`}
                              placeholder="Décrivez votre projet en détail..."
                            />
                            <div className="flex justify-between mt-1">
                              {errors.description ? (
                                <p className="text-red-500 text-xs">{errors.description}</p>
                              ) : (
                                <span />
                              )}
                              <span className="text-xs text-gray-400">
                                {formData.description.length} caractères
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* Step 3 — Budget & fichiers */}
                      {step === 3 && (
                        <motion.div
                          key="step3"
                          custom={direction}
                          variants={variants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.3 }}
                          className="space-y-6"
                        >
                          <div>
                            <div className="flex justify-between items-baseline mb-2">
                              <label className="text-sm font-medium text-gray-700">
                                Budget estimé
                              </label>
                              <motion.span
                                key={formData.budget}
                                initial={{ scale: 1.15 }}
                                animate={{ scale: 1 }}
                                className="text-lg font-heading font-bold text-primary-700"
                              >
                                {formatFCFA(formData.budget)}
                              </motion.span>
                            </div>
                            <input
                              type="range"
                              min={50000}
                              max={5000000}
                              step={50000}
                              value={formData.budget}
                              onChange={(e) => update('budget', Number(e.target.value))}
                              className="w-full accent-primary-700"
                            />
                            <div className="flex justify-between text-xs text-gray-400 mt-1">
                              <span>50 000 FCFA</span>
                              <span>5 000 000+ FCFA</span>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Pièces jointes (cahier des charges, maquettes...)
                            </label>
                            <div
                              onDragOver={(e) => {
                                e.preventDefault();
                                setIsDragging(true);
                              }}
                              onDragLeave={() => setIsDragging(false)}
                              onDrop={(e) => {
                                e.preventDefault();
                                setIsDragging(false);
                                handleFiles(e.dataTransfer.files);
                              }}
                              className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                                isDragging
                                  ? 'border-primary-600 bg-primary-50'
                                  : 'border-gray-300 hover:border-primary-400'
                              }`}
                            >
                              <input
                                type="file"
                                multiple
                                onChange={(e) => handleFiles(e.target.files)}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                              />
                              <Upload className="mx-auto mb-2 text-gray-400" size={28} />
                              <p className="text-sm text-gray-500">
                                Glissez vos fichiers ici ou{' '}
                                <span className="text-primary-700 font-medium">
                                  parcourez
                                </span>
                              </p>
                            </div>

                            {formData.files.length > 0 && (
                              <ul className="mt-3 space-y-2">
                                {formData.files.map((file, i) => (
                                  <motion.li
                                    key={`${file.name}-${i}`}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2 text-sm"
                                  >
                                    <span className="flex items-center gap-2 text-gray-600 truncate">
                                      <FileText size={16} className="shrink-0" />
                                      <span className="truncate">{file.name}</span>
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => removeFile(i)}
                                      className="text-gray-400 hover:text-red-500 transition-colors"
                                    >
                                      <XIcon size={16} />
                                    </button>
                                  </motion.li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                      {step > 1 ? (
                        <button
                          type="button"
                          onClick={goBack}
                          className="flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
                        >
                          <ArrowLeft size={16} />
                          Retour
                        </button>
                      ) : (
                        <span />
                      )}

                      {step < STEPS.length ? (
                        <Button type="button" variant="primary" onClick={goNext}>
                          Continuer
                          <ArrowRight size={16} className="ml-2" />
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          variant="primary"
                          loading={loading}
                          onClick={handleSubmit}
                        >
                          <CheckCircle2 size={16} className="mr-2" />
                          Envoyer la demande
                        </Button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}