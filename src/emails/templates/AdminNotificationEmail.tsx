import * as React from 'react';
import { BaseEmail } from './BaseEmail';

interface AdminNotificationEmailProps {
  type: 'message' | 'devis' | 'commande' | 'inscription';
  data: any;
}

export const AdminNotificationEmail = ({ type, data }: AdminNotificationEmailProps) => {
  const getTypeLabel = () => {
    switch (type) {
      case 'message': return '📧 Nouveau message';
      case 'devis': return '📄 Nouvelle demande de devis';
      case 'commande': return '🛒 Nouvelle commande';
      case 'inscription': return '👤 Nouvelle inscription';
      default: return '📬 Nouvelle notification';
    }
  };

  const getContent = () => {
    switch (type) {
      case 'message':
        return (
          <>
            <p><strong>De :</strong> {data.name} ({data.email})</p>
            <p><strong>Sujet :</strong> {data.subject || 'Sans sujet'}</p>
            <p><strong>Message :</strong> {data.message}</p>
          </>
        );
      case 'devis':
        return (
          <>
            <p><strong>Client :</strong> {data.clientName} ({data.clientEmail})</p>
            <p><strong>Service :</strong> {data.serviceType}</p>
            <p><strong>Description :</strong> {data.description}</p>
            {data.budget && <p><strong>Budget :</strong> {data.budget.toLocaleString()} FCFA</p>}
          </>
        );
      case 'commande':
        return (
          <>
            <p><strong>Client :</strong> {data.clientName} ({data.clientEmail})</p>
            <p><strong>Total :</strong> {data.total.toLocaleString()} FCFA</p>
            <p><strong>Référence :</strong> {data.reference}</p>
          </>
        );
      case 'inscription':
        return (
          <>
            <p><strong>Nom :</strong> {data.name}</p>
            <p><strong>Email :</strong> {data.email}</p>
          </>
        );
      default:
        return <p>Données non disponibles</p>;
    }
  };

  return (
    <BaseEmail title={getTypeLabel()} preview="Nouvelle notification">
      <h2 style={{ fontSize: '20px', margin: '0 0 10px 0' }}>
        {getTypeLabel()}
      </h2>
      
      <div style={{ 
        backgroundColor: '#f7fafc', 
        borderRadius: '8px', 
        padding: '20px',
        margin: '20px 0'
      }}>
        {getContent()}
      </div>
      
      <div style={{ textAlign: 'center' }}>
        <a href={`${process.env.NEXT_PUBLIC_APP_URL}/admin`} className="button">
          Voir dans le tableau de bord
        </a>
      </div>
    </BaseEmail>
  );
};
