import React from 'react';
import { Link } from 'react-router-dom';
import { DocumentDuplicateIcon, PlusIcon } from '@heroicons/react/24/outline';
import Button from '../UI/Button';

interface EmptyStateProps {
  title: string;
  description: string;
  actionText: string;
  actionLink: string;
  icon?: React.ComponentType<{ className?: string }>;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionText,
  actionLink,
  icon: Icon = DocumentDuplicateIcon,
}) => {
  return (
    <div className="text-center py-12">
      <Icon className="mx-auto h-12 w-12 text-gray-400" />
      <h3 className="mt-2 text-sm font-medium text-gray-900">
        {title}
      </h3>
      <p className="mt-1 text-sm text-gray-500">
        {description}
      </p>
      <div className="mt-6">
        <Link to={actionLink}>
          <Button>
            <PlusIcon className="h-4 w-4 mr-2" />
            {actionText}
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default EmptyState;