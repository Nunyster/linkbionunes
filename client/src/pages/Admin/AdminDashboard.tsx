import React, { useState, useEffect } from 'react';
import {
  UsersIcon,
  DocumentDuplicateIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline';
import { useLanguage } from '../../contexts/LanguageContext';
import LoadingSpinner from '../../components/UI/LoadingSpinner';

interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  totalPages: number;
  totalRevenue: number;
  newUsersToday: number;
  newUsersLast30Days: number;
}

const AdminDashboard: React.FC = () => {
  const { t } = useLanguage();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      // Simular carregamento de estatísticas
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setStats({
        totalUsers: 1250,
        activeUsers: 1180,
        totalPages: 3420,
        totalRevenue: 15680.50,
        newUsersToday: 12,
        newUsersLast30Days: 340,
      });
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
          {t('admin.title')}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Painel administrativo da plataforma LinkBio
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <UsersIcon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {t('admin.totalUsers')}
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {stats?.totalUsers.toLocaleString()}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <UsersIcon className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {t('admin.activeUsers')}
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {stats?.activeUsers.toLocaleString()}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <DocumentDuplicateIcon className="h-8 w-8 text-purple-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Total de Páginas
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {stats?.totalPages.toLocaleString()}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CurrencyDollarIcon className="h-8 w-8 text-yellow-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {t('admin.totalRevenue')}
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    ${stats?.totalRevenue.toLocaleString()}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Growth Chart */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium">Crescimento de Usuários</h3>
          </div>
          <div className="card-body">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Novos usuários hoje</span>
                <span className="text-lg font-semibold text-green-600">
                  +{stats?.newUsersToday}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Últimos 30 dias</span>
                <span className="text-lg font-semibold text-blue-600">
                  +{stats?.newUsersLast30Days}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Taxa de ativação</span>
                <span className="text-lg font-semibold text-purple-600">
                  {stats ? ((stats.activeUsers / stats.totalUsers) * 100).toFixed(1) : 0}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium">Atividade Recente</h3>
          </div>
          <div className="card-body">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-green-400 rounded-full"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">
                    Novo usuário registrado: <span className="font-medium">João Silva</span>
                  </p>
                  <p className="text-xs text-gray-500">2 minutos atrás</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-blue-400 rounded-full"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">
                    Página criada: <span className="font-medium">"Meu Portfólio"</span>
                  </p>
                  <p className="text-xs text-gray-500">5 minutos atrás</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-yellow-400 rounded-full"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">
                    Domínio comprado: <span className="font-medium">exemplo.com</span>
                  </p>
                  <p className="text-xs text-gray-500">10 minutos atrás</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-purple-400 rounded-full"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">
                    Upgrade para plano Pro: <span className="font-medium">Maria Santos</span>
                  </p>
                  <p className="text-xs text-gray-500">15 minutos atrás</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-medium">Ações Rápidas</h3>
        </div>
        <div className="card-body">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="flex items-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
              <UsersIcon className="h-6 w-6 text-blue-600 mr-3" />
              <div className="text-left">
                <p className="text-sm font-medium text-blue-900">Gerenciar Usuários</p>
                <p className="text-xs text-blue-700">Ver todos os usuários</p>
              </div>
            </button>

            <button className="flex items-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
              <DocumentDuplicateIcon className="h-6 w-6 text-green-600 mr-3" />
              <div className="text-left">
                <p className="text-sm font-medium text-green-900">Gerenciar Planos</p>
                <p className="text-xs text-green-700">Configurar planos</p>
              </div>
            </button>

            <button className="flex items-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
              <ChartBarIcon className="h-6 w-6 text-purple-600 mr-3" />
              <div className="text-left">
                <p className="text-sm font-medium text-purple-900">Analytics Gerais</p>
                <p className="text-xs text-purple-700">Ver relatórios</p>
              </div>
            </button>

            <button className="flex items-center p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors">
              <CurrencyDollarIcon className="h-6 w-6 text-yellow-600 mr-3" />
              <div className="text-left">
                <p className="text-sm font-medium text-yellow-900">Relatório Financeiro</p>
                <p className="text-xs text-yellow-700">Ver receitas</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;