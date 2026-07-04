// prisma/seed.js
require('dotenv').config()

const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient({})

async function main() {
  console.log('🌱 Début du seed...')

  try {
    await prisma.$connect()
    console.log('✅ Connexion à la base de données réussie')

    // 1. Créer l'administrateur (sans hashage, en clair pour le seed)
    const admin = await prisma.user.upsert({
      where: { email: 'admin@itmaster-africa.com' },
      update: {},
      create: {
        email: 'admin@itmaster-africa.com',
        password: 'Admin123!', // ⚠️ En clair, sera hashé plus tard dans l'app
        name: 'Administrateur',
        role: 'ADMIN',
        phone: '+221781234567',
      },
    })
    console.log('✅ Administrateur créé:', admin.email)

    // 2. Créer les services
    const servicesData = [
      {
        title: 'Développement Web',
        slug: 'developpement-web',
        description: 'Création de sites web modernes et performants',
        icon: 'Code',
        category: 'DEVELOPPEMENT',
        features: ['React/Next.js', 'Node.js', 'Tailwind CSS', 'TypeScript'],
        isActive: true,
        price: 500000,
      },
      {
        title: 'Développement Mobile',
        slug: 'developpement-mobile',
        description: 'Applications mobiles natives et cross-platform.',
        icon: 'Smartphone',
        category: 'DEVELOPPEMENT',
        features: ['React Native', 'Flutter', 'iOS', 'Android'],
        isActive: true,
        price: 800000,
      },
      {
        title: 'Formations Digitales',
        slug: 'formations-digitales',
        description: 'Formations professionnelles en technologies',
        icon: 'GraduationCap',
        category: 'FORMATION',
        features: ['Programmation', 'Design UI/UX', 'Marketing Digital'],
        isActive: true,
        price: 150000,
      },
      {
        title: 'Accompagnement Scolaire',
        slug: 'accompagnement-scolaire',
        description: 'Soutien personnalisé pour la réussite académique.',
        icon: 'BookOpen',
        category: 'ACCOMPAGNEMENT_SCOLAIRE',
        features: ['Mathématiques', 'Physique', 'Informatique'],
        isActive: true,
        price: 75000,
      },
    ]

    for (const service of servicesData) {
      await prisma.service.upsert({
        where: { slug: service.slug },
        update: service,
        create: service,
      })
    }
    console.log('✅ Services créés')

    // 3. Créer des témoignages
    await prisma.testimonial.createMany({
      data: [
        {
          clientName: 'Jean Dupont',
          clientRole: 'CEO, TechStart',
          content: 'ITMASTER-AFRICA a transformé notre présence digitale. Un travail exceptionnel !',
          rating: 5,
          isActive: true,
        },
        {
          clientName: 'Marie Diallo',
          clientRole: 'Étudiante',
          content: "Grâce à l'accompagnement scolaire, j'ai réussi mon examen avec mention.",
          rating: 5,
          isActive: true,
        },
      ],
      skipDuplicates: true,
    })
    console.log('✅ Témoignages créés')

    // 4. Créer des projets
    await prisma.projet.createMany({
      data: [
        {
          title: 'E-commerce Dakar Market',
          slug: 'dakar-market',
          description: 'Plateforme de vente en ligne pour les artisans locaux',
          category: 'WEB',
          technologies: ['Next.js', 'Stripe', 'PostgreSQL'],
          image: '/images/projets/dakar-market.jpg',
          images: ['/images/projets/dakar-market-1.jpg'],
          isFeatured: true,
          clientName: 'Dakar Market',
          completionDate: new Date('2025-12-15'),
        },
        {
          title: 'Application Mobile Santé+',
          slug: 'sante-plus',
          description: 'Application de suivi médical pour les cliniques',
          category: 'MOBILE',
          technologies: ['React Native', 'Node.js', 'Firebase'],
          image: '/images/projets/sante-plus.jpg',
          images: ['/images/projets/sante-plus-1.jpg'],
          isFeatured: true,
          clientName: 'Groupe Santé Afrique',
          completionDate: new Date('2026-01-20'),
        },
      ],
      skipDuplicates: true,
    })
    console.log('✅ Projets créés')

    console.log('🎉 Seed terminé avec succès !')
  } catch (error) {
    console.error('❌ Erreur:', error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

main()
  .catch((e) => {
    console.error('❌ Erreur fatale:', e)
    process.exit(1)
  })