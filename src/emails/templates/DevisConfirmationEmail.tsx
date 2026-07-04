import * as React from 'react';
import { BaseEmail } from './BaseEmail';

interface DevisConfirmationEmailProps {
  name: string;
  reference: string;
  serviceType: string;
  description: string;
  budget?: number;
}

export const DevisConfirmationEmail = ({
  name,
  reference,
  serviceType,
  description,
  budget,
}: DevisConfirmationEmailProps) => {
  return (
    <BaseEmail title="Confirmation de votre devis" preview="Votre devis a été reçu avec succès">
      <h2 style={{ fontSize: '20px', margin: '0 0 10px 0' }}>
        Bonjour {name} 👋
      </h2>
      
      <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#4a5568' }}>
        Nous accusons réception de votre demande de devis.
      </p>
      
      <div style={{ 
        backgroundColor: '#f7fafc', 
        borderRadius: '8px', 
        padding: '20px',
        margin: '20px 0'
      }}>
        <h3 style={{ margin: '0 0 10px 0' }}>📋 Récapitulatif</h3>
        <p><strong>Référence :</strong> {reference}</p>
        <p><strong>Service :</strong> {serviceType}</p>
        <p><strong>Description :</strong> {description}</p>
        {budget && <p><strong>Budget estimé :</strong> {budget.toLocaleString()} FCFA</p>}
      </div>
      
      <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#4a5568' }}>
        Notre équipe va étudier votre demande et vous reviendra dans les plus brefs délais.
      </p>
      
      <div style={{ textAlign: 'center' }}>
        <a href={`${process.env.NEXT_PUBLIC_APP_URL}/devis`} className="button">
          Voir mon devis
        </a>
      </div>
    </BaseEmail>
  );
};
