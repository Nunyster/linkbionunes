import React from 'react';
import {
  EyeIcon,
  CursorArrowRaysIcon,
  DocumentDuplicateIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';
import { Page } from '../../types';

interface PageStatsProps {
  pages: Page[];
}

const PageStats: React.FC<PageStatsProps> = ({ pages }) => {
  const totalViews = pages.reduce((sum, page) => sum + (page.viewCount || 0), 0);
  const totalLinks = pages.reduce((sum, page) => sum + (page.links?.length || 0), 0);
  const activePages = pages.filter(page => page.isActive).length;
  const publicPages = pages.filter(page => page.isPublic).length;

  const stats = [
    {
      name: 'Total de Páginas',
      value: pages.length,
      icon: DocumentDuplicateIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      name: 'Páginas Ativas',
      value: activePages,
      icon: CheckCircleIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      name: 'Total de Visualizações',
      value: totalViews.toLocaleString(),
      icon: EyeIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      name: 'Total de Links',
      value: totalLinks,
      icon: CursorArrowRaysIcon,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ];

  if (pages.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.name} className="card">
            <div className="card-body">
              <div className="flex items-center">
                <div className={`flex-shrink-0 p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.name}
                    </dt>
                    <dd className="text-lg font-semibold text-gray-900">
                      {stat.value}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PageStats;