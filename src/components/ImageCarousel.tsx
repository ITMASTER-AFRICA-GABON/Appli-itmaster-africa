'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

// 1. Mettez ici les noms de vos images
//    Assurez-vous que ces images existent dans le dossier /public/assets/images/
const images = [
  '/assets/images/image2.jpeg', // Remplacez par le nom de votre première image
  '/assets/images/image7.jpg', // Remplacez par le nom de votre deuxième image
  '/assets/images/image6.jpg'  // Remplacez par le nom de votre troisième image
]

// 2. Définissez ici la durée en millisecondes entre chaque image
const DURATION_MS = 5000

export function ImageCarousel() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length)
    }, DURATION_MS)

    // Nettoyage de l'intervalle quand le composant est démonté
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full h-full overflow-hidden rounded-2xl shadow-lg">
      <AnimatePresence>
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <Image
            src={images[index]}
            alt={`Image carrousel ${index + 1}`}
            layout="fill"
            objectFit="cover"
            priority={index === 0} // Priorise le chargement de la première image
          />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}