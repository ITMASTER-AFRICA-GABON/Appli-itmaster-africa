// prisma/seed_mysql2.js
require('dotenv').config();
const mysql = require('mysql2/promise');

function parseMysqlUrl(url) {
  // mysql
  // ://user:pass@host:port/db
  const m = url.match(/^mysql:\/\/([^:]+):([^@]+)@([^:/]+)(?::(\d+))?\/(.+)$/);
  if (!m) throw new Error('DATABASE_URL invalide');
  return { user: m[1], password: m[2], host: m[3], port: m[4] ? Number(m[4]) : 3306, database: m[5] };
}

async function main(){
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL manquante');
  const cfg = parseMysqlUrl(url);
  const conn = await mysql.createConnection({ host: cfg.host, user: cfg.user, password: cfg.password, database: cfg.database, port: cfg.port });
  console.log('Connected to MySQL', cfg.host, cfg.database);

  const [rows] = await conn.query('SHOW TABLES');
  const tables = rows.map(r => Object.values(r)[0]);
  function find(tableName){
    return tables.find(t => t.toLowerCase() === tableName.toLowerCase());
  }

  const userTable = find('User') || find('user');
  const serviceTable = find('Service') || find('service');
  const testimonialTable = find('Testimonial') || find('testimonial');
  const projetTable = find('Projet') || find('projet');

  if (!userTable || !serviceTable || !testimonialTable || !projetTable) {
    console.warn('Tables manquantes. Tables trouvées:', tables);
  }

  // 1) admin
  try{
    const crypto = require('crypto');
    const now = new Date().toISOString().slice(0,19).replace('T',' ');
    if (userTable) {
      const adminId = 'c' + crypto.randomUUID();
      const bcrypt = require('bcryptjs');
      const hashedAdminPassword = await bcrypt.hash('Admin123!', 12);
      await conn.execute(`INSERT INTO \`${userTable}\` (id,email,password,name,role,phone,createdAt,updatedAt) VALUES (?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE password=VALUES(password), name=VALUES(name), updatedAt=VALUES(updatedAt)`,
        [adminId,'admin@itmaster-africa.com',hashedAdminPassword,'Administrateur','ADMIN','+221781234567',now,now]);
      console.log('Admin upserted');
    }

    // 2) services
    const services = [
      { title: 'Développement Web', slug: 'developpement-web', description: 'Création de sites web modernes et performants', icon: 'Code', category: 'DEVELOPPEMENT', features: ['React/Next.js','Node.js','Tailwind CSS','TypeScript'], isActive: 1, price: 500000 },
      { title: 'Développement Mobile', slug: 'developpement-mobile', description: 'Applications mobiles natives et cross-platform.', icon: 'Smartphone', category: 'DEVELOPPEMENT', features: ['React Native','Flutter','iOS','Android'], isActive: 1, price: 800000 },
      { title: 'Formations Digitales', slug: 'formations-digitales', description: 'Formations professionnelles en technologies', icon: 'GraduationCap', category: 'FORMATION', features: ['Programmation','Design UI/UX','Marketing Digital'], isActive: 1, price: 150000 },
      { title: 'Accompagnement Scolaire', slug: 'accompagnement-scolaire', description: 'Soutien personnalisé pour la réussite académique.', icon: 'BookOpen', category: 'ACCOMPAGNEMENT_SCOLAIRE', features: ['Mathématiques','Physique','Informatique'], isActive: 1, price: 75000 },
    ];

    if (serviceTable) {
      for (const s of services) {
        const sid = 'c' + crypto.randomUUID();
        await conn.execute(`INSERT INTO \`${serviceTable}\` (id,title,slug,description,icon,category,features,isActive,price,createdAt,updatedAt) VALUES (?,?,?,?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE description=VALUES(description), features=VALUES(features)` ,
          [sid,s.title,s.slug,s.description,s.icon,s.category,JSON.stringify(s.features),s.isActive,s.price,now,now]);
      }
      console.log('Services upserted');
    }

    // 3) testimonials
    if (testimonialTable) {
      const tid1 = 'c' + crypto.randomUUID();
      await conn.execute(`INSERT INTO \`${testimonialTable}\` (id,clientName,clientRole,content,rating,isActive,createdAt,updatedAt) VALUES (?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE content=VALUES(content)` ,
        [tid1,'Jean Dupont','CEO, TechStart','ITMASTER-AFRICA a transformé notre présence digitale. Un travail exceptionnel !',5,1,now,now]);
      const tid2 = 'c' + crypto.randomUUID();
      await conn.execute(`INSERT INTO \`${testimonialTable}\` (id,clientName,clientRole,content,rating,isActive,createdAt,updatedAt) VALUES (?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE content=VALUES(content)` ,
        [tid2,'Marie Diallo','Étudiante',"Grâce à l'accompagnement scolaire, j'ai réussi mon examen avec mention.",5,1,now,now]);
      console.log('Testimonials upserted');
    }

    // 4) projets
    if (projetTable) {
      const pid1 = 'c' + crypto.randomUUID();
      await conn.execute(`INSERT INTO \`${projetTable}\` (id,title,slug,description,category,technologies,image,images,isFeatured,clientName,completionDate,createdAt,updatedAt) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE description=VALUES(description)` ,
        [pid1,'E-commerce Dakar Market','dakar-market','Plateforme de vente en ligne pour les artisans locaux','WEB',JSON.stringify(['Next.js','Stripe','PostgreSQL']),'/images/projets/dakar-market.jpg',JSON.stringify(['/images/projets/dakar-market-1.jpg']),1,'Dakar Market','2025-12-15',now,now]);
      const pid2 = 'c' + crypto.randomUUID();
      await conn.execute(`INSERT INTO \`${projetTable}\` (id,title,slug,description,category,technologies,image,images,isFeatured,clientName,completionDate,createdAt,updatedAt) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE description=VALUES(description)` ,
        [pid2,'Application Mobile Santé+','sante-plus','Application de suivi médical pour les cliniques','MOBILE',JSON.stringify(['React Native','Node.js','Firebase']),'/images/projets/sante-plus.jpg',JSON.stringify(['/images/projets/sante-plus-1.jpg']),1,'Groupe Santé Afrique','2026-01-20',now,now]);
      console.log('Projets upserted');
    }

    console.log('Seed MySQL terminé');
  } catch (e){
    console.error('Erreur seed:', e);
    process.exitCode = 1;
  } finally {
    await conn.end();
  }
}

main().catch(e=>{ console.error(e); process.exit(1)});
