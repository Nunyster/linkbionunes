import React, { useState, useEffect } from 'react';
import {
  EyeIcon,
  CursorArrowRaysIcon,
  UsersIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline';
import { useLanguage } from '../../contexts/LanguageContext';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import { pageService } from '../../services/pageService';
import { AnalyticsData, Page } from '../../types';

const Analytics: React.FC = () => {
  const { t } = useLanguage();
  const [pages, setPages] = useState<Page[]>([]);
  const [selectedPage, setSelectedPage] = useState<string>('');
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [period, setPeriod] = useState('30d');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPages();
  }, []);

  useEffect(() => {
    if (selectedPage) {
      loadAnalytics();
    }
  }, [selectedPage, period]);

  const loadPages = async () => {
    try {
      const data = await pageService.getPages();
      setPages(data);
      if (data.length > 0) {
        setSelectedPage(data[0].id);
      }
    } catch (error) {
      console.error('Erro ao carregar páginas:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadAnalytics = async () => {
    if (!selectedPage) return;

    try {
      setLoading(true);
      const data = await pageService.getPageAnalytics(selectedPage, period);
      setAnalytics(data);
    } catch (error) {
      console.error('Erro ao carregar analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !analytics) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (pages.length === 0) {
    return (
      <div className="text-center py-12">
        <ChartBarIcon className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">
          Nenhuma página encontrada
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Crie uma página para ver as estatísticas
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            {t('analytics.title')}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Acompanhe o desempenho das suas páginas
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Página
          </label>
          <select
            className="input"
            value={selectedPage}
            onChange={(e) => setSelectedPage(e.target.value)}
          >
            {pages.map((page) => (
              <option key={page.id} value={page.id}>
                {page.name}
              </option>
            ))}
          </select>
        </div>
        
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Período
          </label>
          <select
            className="input"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option value="7d">Últimos 7 dias</option>
            <option value="30d">Últimos 30 dias</option>
            <option value="90d">Últimos 90 dias</option>
            <option value="1y">Último ano</option>
          </select>
        </div>
      </div>

      {analytics && (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="card">
              <div className="card-body">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <EyeIcon className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {t('analytics.pageViews')}
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {analytics.totalViews.toLocaleString()}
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
                        {t('analytics.linkClicks')}
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {analytics.totalClicks.toLocaleString()}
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
                    <UsersIcon className="h-8 w-8 text-purple-600" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {t('analytics.uniqueVisitors')}
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {analytics.uniqueVisitors.toLocaleString()}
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
                    <ChartBarIcon className="h-8 w-8 text-orange-600" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Taxa de Cliques
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {analytics.totalViews > 0 
                          ? ((analytics.totalClicks / analytics.totalViews) * 100).toFixed(1)
                          : 0}%
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Charts and Tables */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Views Chart */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-medium">Visualizações por Data</h3>
              </div>
              <div className="card-body">
                {analytics.viewsByDate.length > 0 ? (
                  <div className="space-y-2">
                    {analytics.viewsByDate.slice(-7).map((item) => (
                      <div key={item.date} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">
                          {new Date(item.date).toLocaleDateString('pt-BR')}
                        </span>
                        <div className="flex items-center space-x-4">
                          <span className="text-sm font-medium text-blue-600">
                            {item.views} views
                          </span>
                          <span className="text-sm font-medium text-green-600">
                            {item.clicks} cliques
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">
                    Nenhum dado disponível para o período selecionado
                  </p>
                )}
              </div>
            </div>

            {/* Top Links */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-medium">{t('analytics.topLinks')}</h3>
              </div>
              <div className="card-body">
                {analytics.topLinks.length > 0 ? (
                  <div className="space-y-3">
                    {analytics.topLinks.map((link, index) => (
                      <div key={link.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </span>
                          <span className="text-sm font-medium text-gray-900 truncate">
                            {link.title}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-gray-600">
                          {link.clicks} cliques
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">
                    Nenhum clique registrado ainda
                  </p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Analytics;