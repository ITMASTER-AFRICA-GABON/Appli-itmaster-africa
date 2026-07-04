'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { FileText } from 'lucide-react';

// ✅ Icônes en SVG pur (ne dépendent pas de lucide-react)
const CheckCircleIcon = ({ className = "w-4 h-4" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const XCircleIcon = ({ className = "w-4 h-4" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10"/>
    <line x1="15" y1="9" x2="9" y2="15"/>
    <line x1="9" y1="9" x2="15" y2="15"/>
  </svg>
);

const ClockIcon = ({ className = "w-4 h-4" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

interface Devis {
  id: string;
  reference: string;
  clientName: string;
  clientEmail: string;
  clientPhone?: string;
  serviceType: string;
  description: string;
  budget?: number;
  status: string;
  createdAt: string;
}

export default function AdminDevis() {
  const [devis, setDevis] = useState<Devis[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDevis();
  }, []);

  const fetchDevis = async () => {
    try {
      const response = await fetch('/api/devis');
      const data = await response.json();
      setDevis(data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateDevisStatus = async (id: string, status: string) => {
    try {
      await fetch('/api/devis', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status })
      });
      fetchDevis();
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'text-yellow-500 bg-yellow-50';
      case 'IN_REVIEW': return 'text-blue-500 bg-blue-50';
      case 'APPROVED': return 'text-green-500 bg-green-50';
      case 'REJECTED': return 'text-red-500 bg-red-50';
      case 'CONVERTED': return 'text-purple-500 bg-purple-50';
      default: return 'text-gray-500 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING':
      case 'IN_REVIEW':
        return <ClockIcon className="w-3 h-3 inline mr-1" />;
      case 'APPROVED':
      case 'CONVERTED':
        return <CheckCircleIcon className="w-3 h-3 inline mr-1" />;
      case 'REJECTED':
        return <XCircleIcon className="w-3 h-3 inline mr-1" />;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-heading font-bold mb-6">Devis</h1>

      <div className="grid gap-4">
        {devis.length === 0 ? (
          <Card className="p-8 text-center text-gray-500">
            <FileText className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Aucun devis reçu</p>
          </Card>
        ) : (
          devis.map((item) => (
            <Card key={item.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="font-semibold">{item.clientName}</h3>
                    <span className="text-sm text-gray-500">{item.clientEmail}</span>
                    <span className={`text-xs px-2 py-1 rounded-full flex items-center ${getStatusColor(item.status)}`}>
                      {getStatusIcon(item.status)}
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">
                    <span className="font-medium">Référence:</span> {item.reference}
                  </p>
                  <p className="text-sm text-gray-600 mb-1">
                    <span className="font-medium">Service:</span> {item.serviceType}
                  </p>
                  <p className="text-gray-700 text-sm mb-2">{item.description}</p>
                  {item.budget && (
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Budget:</span> {item.budget.toLocaleString()} FCFA
                    </p>
                  )}
                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(item.createdAt).toLocaleDateString('fr-FR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
                <div className="flex flex-col space-y-2 ml-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateDevisStatus(item.id, 'APPROVED')}
                  >
                    <CheckCircleIcon className="w-4 h-4 mr-1" />
                    Approuver
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateDevisStatus(item.id, 'REJECTED')}
                  >
                    <XCircleIcon className="w-4 h-4 mr-1" />
                    Rejeter
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
