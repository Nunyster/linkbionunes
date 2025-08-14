import React from 'react';
import {
  CheckIcon,
  XMarkIcon,
  EyeIcon,
  EyeSlashIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';
import Button from '../UI/Button';

interface BulkActionsProps {
  selectedCount: number;
  onActivate: () => void;
  onDeactivate: () => void;
  onMakePublic: () => void;
  onMakePrivate: () => void;
  onDelete: () => void;
  onClearSelection: () => void;
}

const BulkActions: React.FC<BulkActionsProps> = ({
  selectedCount,
  onActivate,
  onDeactivate,
  onMakePublic,
  onMakePrivate,
  onDelete,
  onClearSelection,
}) => {
  if (selectedCount === 0) {
    return null;
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-900">
            {selectedCount} página(s) selecionada(s)
          </span>
          
          <div className="flex items-center space-x-2">
            <Button
              size="sm"
              variant="secondary"
              onClick={onActivate}
            >
              <CheckIcon className="h-4 w-4 mr-1" />
              Ativar
            </Button>
            
            <Button
              size="sm"
              variant="secondary"
              onClick={onDeactivate}
            >
              <XMarkIcon className="h-4 w-4 mr-1" />
              Desativar
            </Button>
            
            <Button
              size="sm"
              variant="secondary"
              onClick={onMakePublic}
            >
              <EyeIcon className="h-4 w-4 mr-1" />
              Tornar Público
            </Button>
            
            <Button
              size="sm"
              variant="secondary"
              onClick={onMakePrivate}
            >
              <EyeSlashIcon className="h-4 w-4 mr-1" />
              Tornar Privado
            </Button>
            
            <Button
              size="sm"
              variant="danger"
              onClick={onDelete}
            >
              <TrashIcon className="h-4 w-4 mr-1" />
              Excluir
            </Button>
          </div>
        </div>
        
        <Button
          size="sm"
          variant="ghost"
          onClick={onClearSelection}
        >
          Cancelar
        </Button>
      </div>
    </div>
  );
};

export default BulkActions;