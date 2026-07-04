'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { MessageSquare, FileText, Users, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

// Icônes non disponibles dans cette version de lucide-react → SVG inline
const TrendingUp = ({ className = 'w-5 h-5' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
);

const TrendingDown = ({ className = 'w-5 h-5' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>
    <polyline points="17 18 23 18 23 12"/>
  </svg>
);

const Clock = ({ className = 'w-3 h-3' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

interface Stats {
  messages: number;
  devis: number;
  commandes: number;
  users: number;
  revenue: number;
  revenueChange: number;
}

interface RecentMessage {
  id: string;
  name: string;
  email: string;
  subject?: string;
  status: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    messages: 0,
    devis: 0,
    commandes: 0,
    users: 0,
    revenue: 0,
    revenueChange: 0
  });
  const [recentMessages, setRecentMessages] = useState<RecentMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, messagesRes] = await Promise.all([
          fetch('/api/admin/stats'),
          fetch('/api/admin/messages'),
        ]);
        const statsData = await statsRes.json();
        const messagesData = await messagesRes.json();
        setStats(statsData);
        setRecentMessages(Array.isArray(messagesData) ? messagesData.slice(0, 5) : []);
      } catch (error) {
        console.error('Erreur:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const statCards = [
    {
      label: 'Messages',
      value: stats.messages,
      icon: MessageSquare,
      color: 'from-blue-500 to-blue-600',
      href: '/admin/messages',
    },
    {
      label: 'Devis',
      value: stats.devis,
      icon: FileText,
      color: 'from-green-500 to-green-600',
      href: '/admin/devis',
    },
    {
      label: 'Commandes',
      value: stats.commandes,
      icon: ShoppingBag,
      color: 'from-purple-500 to-purple-600',
      href: '/admin/commandes',
    },
    {
      label: 'Utilisateurs',
      value: stats.users,
      icon: Users,
      color: 'from-orange-500 to-orange-600',
      href: '/admin/users',
    },
    {
      label: 'Revenus',
      value: `${stats.revenue.toLocaleString('fr-FR')} FCFA`,
      icon: stats.revenueChange >= 0 ? TrendingUp : TrendingDown,
      color: 'from-emerald-500 to-emerald-600',
      href: '/admin/commandes',
      change: stats.revenueChange,
    }
  ];

  const getStatusBadge = (status: string) => {
    const map: Record<string, string> = {
      PENDING: 'bg-yellow-100 text-yellow-700',
      IN_PROGRESS: 'bg-blue-100 text-blue-700',
      RESOLVED: 'bg-green-100 text-green-700',
      REJECTED: 'bg-red-100 text-red-700',
    };
    return map[status] || 'bg-gray-100 text-gray-700';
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
      <div className="mb-8">
        <h1 className="text-2xl font-heading font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-gray-500 text-sm mt-1">Bienvenue dans l&apos;interface d&apos;administration ITMASTER AFRICA</p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Link href={stat.href} key={index}>
              <Card className="p-5 hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  {stat.change !== undefined && (
                    <span className={`text-xs font-medium ${stat.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change >= 0 ? '+' : ''}{stat.change}%
                    </span>
                  )}
                </div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Derniers messages */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-heading font-bold text-gray-900">Derniers messages</h2>
            <Link href="/admin/messages" className="text-sm text-primary-600 hover:underline">
              Voir tout →
            </Link>
          </div>
          <Card className="divide-y divide-gray-100">
            {recentMessages.length === 0 ? (
              <div className="p-6 text-center text-gray-400">
                <MessageSquare className="w-10 h-10 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">Aucun message reçu</p>
              </div>
            ) : (
              recentMessages.map((msg) => (
                <div key={msg.id} className="p-4 flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-800 text-sm truncate">{msg.name}</p>
                    <p className="text-xs text-gray-500 truncate">{msg.subject || msg.email}</p>
                    <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(msg.createdAt).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap ${getStatusBadge(msg.status)}`}>
                    {msg.status}
                  </span>
                </div>
              ))
            )}
          </Card>
        </div>

        {/* Actions rapides */}
        <div>
          <h2 className="text-lg font-heading font-bold text-gray-900 mb-4">Actions rapides</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Voir les devis', href: '/admin/devis', icon: FileText, color: 'bg-green-50 text-green-700 hover:bg-green-100' },
              { label: 'Gérer les commandes', href: '/admin/commandes', icon: ShoppingBag, color: 'bg-purple-50 text-purple-700 hover:bg-purple-100' },
              { label: 'Utilisateurs', href: '/admin/users', icon: Users, color: 'bg-orange-50 text-orange-700 hover:bg-orange-100' },
              { label: 'Messages', href: '/admin/messages', icon: MessageSquare, color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
            ].map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.href}
                  href={action.href}
                  className={`flex flex-col items-center justify-center p-5 rounded-xl transition-colors text-center ${action.color}`}
                >
                  <Icon className="w-7 h-7 mb-2" />
                  <span className="text-sm font-medium">{action.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
