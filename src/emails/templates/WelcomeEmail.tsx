import * as React from 'react';
import { BaseEmail } from './BaseEmail';

interface WelcomeEmailProps {
  name: string;
  email: string;
}

export const WelcomeEmail = ({ name, email }: WelcomeEmailProps) => {
  return (
    <BaseEmail title="Bienvenue chez ITMASTER-AFRICA" preview="Bienvenue sur notre plateforme">
      <h2 style={{ fontSize: '20px', margin: '0 0 10px 0' }}>
        Bonjour {name} 👋
      </h2>
      
      <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#4a5568' }}>
        Bienvenue sur la plateforme ITMASTER-AFRICA ! Nous sommes ravis de vous compter parmi nous.
      </p>
      
      <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#4a5568' }}>
        Avec votre compte, vous pouvez :
      </p>
      
      <ul style={{ fontSize: '16px', lineHeight: '1.8', color: '#4a5568' }}>
        <li>📦 Passer des commandes sur notre boutique</li>
        <li>📝 Demander des devis pour vos projets</li>
        <li>📧 Suivre vos messages et demandes</li>
        <li>📱 Accéder à vos formations en ligne</li>
      </ul>
      
      <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#4a5568' }}>
        N'hésitez pas à nous contacter si vous avez des questions.
      </p>
      
      <div style={{ textAlign: 'center' }}>
        <a href={process.env.NEXT_PUBLIC_APP_URL} className="button">
          Découvrir nos services
        </a>
      </div>
    </BaseEmail>
  );
};
