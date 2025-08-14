import React from 'react';
import {
  LinkIcon,
  ChatBubbleLeftRightIcon,
  PhoneIcon,
  EnvelopeIcon,
  PhotoIcon,
  DocumentTextIcon,
} from '@heroicons/react/24/outline';

export interface LinkType {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  placeholder: string;
  prefix?: string;
  description: string;
}

export const linkTypes: LinkType[] = [
  {
    id: 'external',
    name: 'Link Externo',
    icon: LinkIcon,
    placeholder: 'https://exemplo.com',
    description: 'Link para site externo'
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    icon: ChatBubbleLeftRightIcon,
    placeholder: '5511999999999',
    prefix: 'https://wa.me/',
    description: 'Número do WhatsApp (com código do país)'
  },
  {
    id: 'phone',
    name: 'Telefone',
    icon: PhoneIcon,
    placeholder: '11999999999',
    prefix: 'tel:+55',
    description: 'Número de telefone'
  },
  {
    id: 'email',
    name: 'Email',
    icon: EnvelopeIcon,
    placeholder: 'contato@exemplo.com',
    prefix: 'mailto:',
    description: 'Endereço de email'
  },
  {
    id: 'modal',
    name: 'Modal/Pop-up',
    icon: PhotoIcon,
    placeholder: '',
    description: 'Abre imagem ou vídeo em modal'
  },
  {
    id: 'internal',
    name: 'Conteúdo Interno',
    icon: DocumentTextIcon,
    placeholder: '',
    description: 'Seção interna da página'
  }
];

interface LinkTypeSelectorProps {
  selectedType: string;
  onTypeChange: (type: string) => void;
}

const LinkTypeSelector: React.FC<LinkTypeSelectorProps> = ({
  selectedType,
  onTypeChange
}) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Tipo de Link
      </label>
      <div className="grid grid-cols-2 gap-3">
        {linkTypes.map((type) => {
          const Icon = type.icon;
          const isSelected = selectedType === type.id;
          
          return (
            <button
              key={type.id}
              type="button"
              onClick={() => onTypeChange(type.id)}
              className={`p-3 rounded-lg border-2 transition-all text-left ${
                isSelected
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2 mb-1">
                <Icon className="h-5 w-5" />
                <span className="font-medium text-sm">{type.name}</span>
              </div>
              <p className="text-xs text-gray-500">{type.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default LinkTypeSelector;