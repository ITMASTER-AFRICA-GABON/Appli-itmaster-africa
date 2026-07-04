// src/app/admin/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '../../components/ui/Card';
import { BarChart, Users, MessageSquare, Package, FileText } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    messages: 0,
    devis: 0,
    commandes: 0,
    clients: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/admin/stats');
        const data = await response.json();
        setStats(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statsCards = [
    { label: 'Messages', value: stats.messages, icon: MessageSquare, color: 'bg-blue-500' },
    { label: 'Devis', value: stats.devis, icon: FileText, color: 'bg-green-500' },
    { label: 'Commandes', value: stats.commandes, icon: Package, color: 'bg-purple-500' },
    { label: 'Clients', value: stats.clients, icon: Users, color: 'bg-orange-500' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Tableau de bord</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-full`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Liste des derniers messages */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Derniers messages</h2>
        {/* ... composant de liste ... */}
      </div>
    </div>
  );
}