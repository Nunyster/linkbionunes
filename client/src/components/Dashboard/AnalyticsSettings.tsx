import React from 'react';
import Input from '../UI/Input';
import { 
  ChartBarIcon, 
  EyeIcon, 
  ShareIcon,
  GlobeAltIcon 
} from '@heroicons/react/24/outline';

interface AnalyticsData {
  googleAnalytics?: string;
  facebookPixel?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  ogImage?: string;
  enableClickTracking?: boolean;
  enableViewTracking?: boolean;
}

interface AnalyticsSettingsProps {
  analytics: AnalyticsData;
  onChange: (analytics: AnalyticsData) => void;
  className?: string;
}

const AnalyticsSettings: React.FC<AnalyticsSettingsProps> = ({
  analytics,
  onChange,
  className = ''
}) => {
  const handleChange = (field: keyof AnalyticsData, value: any) => {
    onChange({
      ...analytics,
      [field]: value
    });
  };

  return (
    <div className={className}>
      <div className="space-y-6">
        {/* Analytics */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <ChartBarIcon className="h-5 w-5 text-gray-600" />
            <h3 className="text-lg font-medium text-gray-900">
              Analytics & Tracking
            </h3>
          </div>
          
          <div className="space-y-4">
            <Input
              label="Google Analytics ID"
              value={analytics.googleAnalytics || ''}
              onChange={(e) => handleChange('googleAnalytics', e.target.value)}
              placeholder="G-XXXXXXXXXX ou UA-XXXXXXXXX-X"
              helperText="ID do Google Analytics para rastrear visitantes"
            />
            
            <Input
              label="Facebook Pixel ID"
              value={analytics.facebookPixel || ''}
              onChange={(e) => handleChange('facebookPixel', e.target.value)}
              placeholder="123456789012345"
              helperText="ID do Facebook Pixel para rastrear conversões"
            />
            
            <div className="space-y-3">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={analytics.enableClickTracking || false}
                  onChange={(e) => handleChange('enableClickTracking', e.target.checked)}
                  className="mr-2"
                />
                <EyeIcon className="h-4 w-4 mr-1" />
                Rastrear cliques nos links
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={analytics.enableViewTracking || false}
                  onChange={(e) => handleChange('enableViewTracking', e.target.checked)}
                  className="mr-2"
                />
                <ChartBarIcon className="h-4 w-4 mr-1" />
                Rastrear visualizações da página
              </label>
            </div>
          </div>
        </div>

        {/* SEO */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <GlobeAltIcon className="h-5 w-5 text-gray-600" />
            <h3 className="text-lg font-medium text-gray-900">
              SEO & Meta Tags
            </h3>
          </div>
          
          <div className="space-y-4">
            <Input
              label="Título da Página (Meta Title)"
              value={analytics.metaTitle || ''}
              onChange={(e) => handleChange('metaTitle', e.target.value)}
              placeholder="Título que aparece no Google"
              helperText="Máximo 60 caracteres para melhor SEO"
              maxLength={60}
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descrição da Página (Meta Description)
              </label>
              <textarea
                className="input"
                rows={3}
                value={analytics.metaDescription || ''}
                onChange={(e) => handleChange('metaDescription', e.target.value)}
                placeholder="Descrição que aparece no Google"
                maxLength={160}
              />
              <p className="text-xs text-gray-500 mt-1">
                Máximo 160 caracteres para melhor SEO
              </p>
            </div>
            
            <Input
              label="Palavras-chave (Meta Keywords)"
              value={analytics.metaKeywords || ''}
              onChange={(e) => handleChange('metaKeywords', e.target.value)}
              placeholder="palavra1, palavra2, palavra3"
              helperText="Palavras-chave separadas por vírgula"
            />
          </div>
        </div>

        {/* Social Media */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <ShareIcon className="h-5 w-5 text-gray-600" />
            <h3 className="text-lg font-medium text-gray-900">
              Compartilhamento Social
            </h3>
          </div>
          
          <div className="space-y-4">
            <Input
              label="Imagem de Compartilhamento (Open Graph)"
              value={analytics.ogImage || ''}
              onChange={(e) => handleChange('ogImage', e.target.value)}
              placeholder="https://exemplo.com/imagem.jpg"
              helperText="Imagem que aparece quando a página é compartilhada"
            />
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-sm text-gray-900 mb-2">
                Pré-visualização do Compartilhamento
              </h4>
              <div className="border border-gray-200 rounded-lg p-3 bg-white">
                {analytics.ogImage && (
                  <div className="w-full h-32 bg-gray-200 rounded mb-2 flex items-center justify-center">
                    <img 
                      src={analytics.ogImage} 
                      alt="Preview" 
                      className="max-h-full max-w-full object-cover rounded"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                )}
                <h5 className="font-medium text-sm text-gray-900">
                  {analytics.metaTitle || 'Título da página'}
                </h5>
                <p className="text-xs text-gray-600 mt-1">
                  {analytics.metaDescription || 'Descrição da página'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsSettings;