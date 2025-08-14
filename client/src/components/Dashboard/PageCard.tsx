import React from 'react';
import { Link } from 'react-router-dom';
import {
  EyeIcon,
  PencilIcon,
  TrashIcon,
  DocumentDuplicateIcon,
  GlobeAltIcon,
  ShareIcon,
} from '@heroicons/react/24/outline';
import { Page } from '../../types';
import { useAuth } from '../../contexts/AuthContext';

interface PageCardProps {
  page: Page;
  onDelete: (page: Page) => void;
  onDuplicate: (page: Page) => void;
  onShare: (page: Page) => void;
}

const PageCard: React.FC<PageCardProps> = ({ page, onDelete, onDuplicate, onShare }) => {
  const { user } = useAuth();

  const getPublicUrl = () => {
    const baseUrl = window.location.origin;
    return `${baseUrl}/${user?.username}/${page.slug}`;
  };

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      <div className="card-body">
        {/* Page Preview */}
        <div className="flex items-center space-x-3 mb-4">
          {page.avatar ? (
            <img
              src={page.avatar}
              alt={page.name}
              className="h-12 w-12 rounded-full object-cover border-2 border-gray-200"
            />
          ) : (
            <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center border-2 border-primary-200">
              <span className="text-lg font-medium text-primary-700">
                {page.name[0]?.toUpperCase()}
              </span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-medium text-gray-900 truncate">
              {page.name}
            </h3>
            <p className="text-sm text-gray-500 truncate">
              /{page.slug}
            </p>
          </div>
        </div>

        {/* Page Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <EyeIcon className="h-4 w-4 mr-1" />
              <span>{page.viewCount || 0}</span>
            </div>
            <div className="flex items-center">
              <DocumentDuplicateIcon className="h-4 w-4 mr-1" />
              <span>{page.links?.length || 0} links</span>
            </div>
          </div>
          <div className="flex items-center">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              page.isActive 
                ? 'bg-green-100 text-green-800' 
                : 'bg-gray-100 text-gray-800'
            }`}>
              {page.isActive ? 'Ativo' : 'Inativo'}
            </span>
          </div>
        </div>

        {/* Description */}
        {page.description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {page.description}
          </p>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div className="flex space-x-2">
            <Link
              to={`/pages/${page.id}/edit`}
              className="p-2 text-primary-600 hover:text-primary-900 hover:bg-primary-50 rounded-md transition-colors"
              title="Editar página"
            >
              <PencilIcon className="h-4 w-4" />
            </Link>
            
            <button
              onClick={() => onDuplicate(page)}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
              title="Duplicar página"
            >
              <DocumentDuplicateIcon className="h-4 w-4" />
            </button>
            
            <button
              onClick={() => onShare(page)}
              className="p-2 text-blue-600 hover:text-blue-900 hover:bg-blue-50 rounded-md transition-colors"
              title="Compartilhar página"
            >
              <ShareIcon className="h-4 w-4" />
            </button>
            
            <button
              onClick={() => onDelete(page)}
              className="p-2 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-md transition-colors"
              title="Excluir página"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>
          
          <a
            href={getPublicUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
            title="Ver página pública"
          >
            <GlobeAltIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default PageCard;