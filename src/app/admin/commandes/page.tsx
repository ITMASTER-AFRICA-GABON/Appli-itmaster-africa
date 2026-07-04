'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ShoppingBag } from 'lucide-react';

interface Commande {
  id: string;
  reference: string;
  clientName: string;
  clientEmail: string;
  total: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
}

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'text-yellow-600 bg-yellow-50',
  PROCESSING: 'text-blue-600 bg-blue-50',
  SHIPPED: 'text-indigo-600 bg-indigo-50',
  DELIVERED: 'text-green-600 bg-green-50',
  CANCELLED: 'text-red-600 bg-red-50',
};

const PAYMENT_COLORS: Record<string, string> = {
  PENDING: 'text-yellow-600 bg-yellow-50',
  PAID: 'text-green-600 bg-green-50',
  FAILED: 'text-red-600 bg-red-50',
  REFUNDED: 'text-gray-600 bg-gray-100',
};

export default function AdminCommandes() {
  const [commandes, setCommandes] = useState<Commande[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCommandes = async () => {
      try {
        const response = await fetch('/api/admin/commandes');
        const data = await response.json();
        setCommandes(data);
      } catch (error) {
        console.error('Erreur:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCommandes();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    try {
      await fetch('/api/admin/commandes', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      setCommandes((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status } : c))
      );
    } catch (error) {
      console.error('Erreur:', error);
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
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-heading font-bold">Commandes</h1>
        <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
          {commandes.length} commande{commandes.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="grid gap-4">
        {commandes.length === 0 ? (
          <Card className="p-8 text-center text-gray-500">
            <ShoppingBag className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>Aucune commande reçue</p>
          </Card>
        ) : (
          commandes.map((commande) => (
            <Card key={commande.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <h3 className="font-semibold">{commande.clientName}</h3>
                    <span className="text-sm text-gray-500">{commande.clientEmail}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${STATUS_COLORS[commande.status] || 'text-gray-600 bg-gray-50'}`}>
                      {commande.status}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full ${PAYMENT_COLORS[commande.paymentStatus] || 'text-gray-600 bg-gray-50'}`}>
                      💳 {commande.paymentStatus}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">
                    <span className="font-medium">Référence:</span> {commande.reference}
                  </p>
                  <p className="text-sm font-semibold text-primary-600">
                    Total: {commande.total.toLocaleString('fr-FR')} FCFA
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(commande.createdAt).toLocaleDateString('fr-FR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <div className="flex flex-col gap-2 ml-4">
                  {commande.status === 'PENDING' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateStatus(commande.id, 'PROCESSING')}
                    >
                      Traiter
                    </Button>
                  )}
                  {commande.status === 'PROCESSING' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateStatus(commande.id, 'SHIPPED')}
                    >
                      Expédier
                    </Button>
                  )}
                  {commande.status === 'SHIPPED' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateStatus(commande.id, 'DELIVERED')}
                    >
                      Livré
                    </Button>
                  )}
                  {!['CANCELLED', 'DELIVERED'].includes(commande.status) && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => updateStatus(commande.id, 'CANCELLED')}
                      className="text-red-500 hover:bg-red-50"
                    >
                      Annuler
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
