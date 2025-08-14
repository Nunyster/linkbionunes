import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  EyeIcon,
  CursorArrowRaysIcon,
  DocumentDuplicateIcon,
  PlusIcon,
  ChartBarIcon,
  GlobeAltIcon,
} from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import Button from '../../components/UI/Button';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import { pageService } from '../../services/pageService';
import { Page, AnalyticsData } from '../../types';

interface DashboardStats {
  totalViews: number;
  totalClicks: number;
  totalPages: number;
  recentPages: Page[];
}

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [stats, setStats] = useState<DashboardStats>({
    totalViews: 0,
    totalClicks: 0,
    totalPages: 0,
    recentPages: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const pages = await pageService.getPages();
      
      // Calcular estatísticas
      const totalViews = pages.reduce((sum, page) => sum + page.viewCount, 0);
      const totalClicks = pages.reduce((sum, page) => 
        sum + (page.links?.reduce((linkSum, link) => linkSum + link.clickCount, 0) || 0), 0
      );

      setStats({
        totalViews,
        totalClicks,
        totalPages: pages.length,
        recentPages: pages.slice(0, 5),
      });
    } catch (error) {
      console.error('Erro ao carregar dados do dashboard:', error);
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
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            {t('dashboard.welcome')}, {user?.firstName}!
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Gerencie suas páginas e acompanhe o desempenho
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          <Link to="/pages/new">
            <Button>
              <PlusIcon className="h-4 w-4 mr-2" />
              {t('dashboard.createPage')}
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <EyeIcon className="h-8 w-8 text-primary-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {t('dashboard.totalViews')}
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {stats.totalViews.toLocaleString()}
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
                <CursorArrowRaysIcon className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {t('dashboard.totalClicks')}
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {stats.totalClicks.toLocaleString()}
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
                <DocumentDuplicateIcon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {t('dashboard.totalPages')}
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {stats.totalPages}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Pages */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Páginas Recentes
            </h3>
          </div>
          <div className="card-body">
            {stats.recentPages.length > 0 ? (
              <div className="space-y-3">
                {stats.recentPages.map((page) => (
                  <div key={page.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      {page.avatar ? (
                        <img
                          src={page.avatar}
                          alt={page.name}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                          <span className="text-sm font-medium text-primary-700">
                            {page.name[0]}
                          </span>
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-medium text-gray-900">{page.name}</p>
                        <p className="text-xs text-gray-500">
                          {page.viewCount} visualizações
                        </p>
                      </div>
                    </div>
                    <Link
                      to={`/pages/${page.id}/edit`}
                      className="text-primary-600 hover:text-primary-900 text-sm font-medium"
                    >
                      Editar
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6">
                <DocumentDuplicateIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">
                  Nenhuma página criada
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Comece criando sua primeira página LinkBio
                </p>
                <div className="mt-6">
                  <Link to="/pages/new">
                    <Button size="sm">
                      <PlusIcon className="h-4 w-4 mr-2" />
                      Criar Página
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              {t('dashboard.quickActions')}
            </h3>
          </div>
          <div className="card-body">
            <div className="space-y-3">
              <Link
                to="/pages/new"
                className="flex items-center p-3 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
              >
                <PlusIcon className="h-6 w-6 text-primary-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-primary-900">
                    {t('dashboard.createPage')}
                  </p>
                  <p className="text-xs text-primary-700">
                    Crie uma nova página LinkBio
                  </p>
                </div>
              </Link>

              <Link
                to="/analytics"
                className="flex items-center p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
              >
                <ChartBarIcon className="h-6 w-6 text-green-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-green-900">
                    {t('dashboard.viewAnalytics')}
                  </p>
                  <p className="text-xs text-green-700">
                    Veja estatísticas detalhadas
                  </p>
                </div>
              </Link>

              <Link
                to="/domains"
                className="flex items-center p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
              >
                <GlobeAltIcon className="h-6 w-6 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-blue-900">
                    {t('dashboard.manageDomains')}
                  </p>
                  <p className="text-xs text-blue-700">
                    Configure domínios personalizados
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;