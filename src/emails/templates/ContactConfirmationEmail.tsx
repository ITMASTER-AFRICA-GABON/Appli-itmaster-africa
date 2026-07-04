import * as React from 'react';
import { BaseEmail } from './BaseEmail';

interface ContactConfirmationEmailProps {
  name: string;
  message: string;
}

export const ContactConfirmationEmail = ({ name, message }: ContactConfirmationEmailProps) => {
  return (
    <BaseEmail title="Nous avons reçu votre message" preview="Nous vous répondrons rapidement">
      <h2 style={{ fontSize: '20px', margin: '0 0 10px 0' }}>
        Bonjour {name} 👋
      </h2>
      
      <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#4a5568' }}>
        Merci de nous avoir contactés. Nous avons bien reçu votre message.
      </p>
      
      <div style={{ 
        backgroundColor: '#f7fafc', 
        borderRadius: '8px', 
        padding: '20px',
        margin: '20px 0'
      }}>
        <h3 style={{ margin: '0 0 10px 0' }}>📝 Votre message</h3>
        <p style={{ margin: '0', color: '#4a5568' }}>"{message}"</p>
      </div>
      
      <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#4a5568' }}>
        Nous vous répondrons dans les plus brefs délais.
      </p>
      
      <div style={{ textAlign: 'center' }}>
        <a href={process.env.NEXT_PUBLIC_APP_URL} className="button">
          Retour à l'accueil
        </a>
      </div>
    </BaseEmail>
  );
};
