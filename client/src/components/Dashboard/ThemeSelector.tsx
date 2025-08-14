import React from 'react';
import { CheckIcon } from '@heroicons/react/24/outline';

export interface Theme {
  id: string;
  name: string;
  description: string;
  backgroundColor: string;
  textColor: string;
  buttonStyle: {
    backgroundColor: string;
    textColor: string;
    borderRadius: string;
    fontSize: string;
    padding: string;
    border?: string;
    shadow?: string;
  };
  preview: {
    gradient?: string;
    pattern?: string;
  };
}

export const themes: Theme[] = [
  {
    id: 'default',
    name: 'Padrão',
    description: 'Tema clássico e limpo',
    backgroundColor: '#ffffff',
    textColor: '#000000',
    buttonStyle: {
      backgroundColor: '#000000',
      textColor: '#ffffff',
      borderRadius: '8px',
      fontSize: '16px',
      padding: '12px 24px',
    },
    preview: {}
  },
  {
    id: 'dark',
    name: 'Escuro',
    description: 'Tema escuro moderno',
    backgroundColor: '#1a1a1a',
    textColor: '#ffffff',
    buttonStyle: {
      backgroundColor: '#ffffff',
      textColor: '#000000',
      borderRadius: '8px',
      fontSize: '16px',
      padding: '12px 24px',
    },
    preview: {}
  },
  {
    id: 'gradient-blue',
    name: 'Azul Gradiente',
    description: 'Gradiente azul vibrante',
    backgroundColor: '#1e3a8a',
    textColor: '#ffffff',
    buttonStyle: {
      backgroundColor: '#3b82f6',
      textColor: '#ffffff',
      borderRadius: '25px',
      fontSize: '16px',
      padding: '14px 28px',
      shadow: '0 4px 14px 0 rgba(59, 130, 246, 0.4)'
    },
    preview: {
      gradient: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)'
    }
  },
  {
    id: 'gradient-purple',
    name: 'Roxo Gradiente',
    description: 'Gradiente roxo elegante',
    backgroundColor: '#581c87',
    textColor: '#ffffff',
    buttonStyle: {
      backgroundColor: '#8b5cf6',
      textColor: '#ffffff',
      borderRadius: '20px',
      fontSize: '16px',
      padding: '14px 28px',
      shadow: '0 4px 14px 0 rgba(139, 92, 246, 0.4)'
    },
    preview: {
      gradient: 'linear-gradient(135deg, #581c87 0%, #8b5cf6 100%)'
    }
  }
];

interface ThemeSelectorProps {
  selectedTheme?: string;
  onThemeSelect: (theme: Theme) => void;
  className?: string;
}

const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  selectedTheme,
  onThemeSelect,
  className = ''
}) => {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Temas Pré-definidos
      </label>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {themes.map((theme) => {
          const isSelected = selectedTheme === theme.id;
          
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => onThemeSelect(theme)}
              className={`relative p-3 rounded-lg border-2 transition-all text-left ${
                isSelected
                  ? 'border-primary-500 ring-2 ring-primary-200'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div 
                className="w-full h-16 rounded-md mb-2 relative overflow-hidden"
                style={{
                  background: theme.preview.gradient || theme.backgroundColor
                }}
              >
                <div className="absolute bottom-2 left-2 right-2">
                  <div
                    className="text-xs px-2 py-1 rounded text-center"
                    style={{
                      backgroundColor: theme.buttonStyle.backgroundColor,
                      color: theme.buttonStyle.textColor,
                      borderRadius: theme.buttonStyle.borderRadius,
                      border: theme.buttonStyle.border,
                      boxShadow: theme.buttonStyle.shadow
                    }}
                  >
                    Link
                  </div>
                </div>
                
                {isSelected && (
                  <div className="absolute top-1 right-1 bg-primary-500 rounded-full p-1">
                    <CheckIcon className="h-3 w-3 text-white" />
                  </div>
                )}
              </div>
              
              <div>
                <h4 className="font-medium text-sm text-gray-900">
                  {theme.name}
                </h4>
                <p className="text-xs text-gray-500 mt-1">
                  {theme.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
      
      <p className="text-xs text-gray-500 mt-2">
        Selecione um tema para aplicar automaticamente as cores e estilos
      </p>
    </div>
  );
};

export default ThemeSelector;