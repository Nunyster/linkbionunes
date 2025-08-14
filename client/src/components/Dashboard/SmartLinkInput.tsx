import React, { useState, useEffect } from 'react';
import Input from '../UI/Input';
import { linkTypes, LinkType } from './LinkTypeSelector';
import ImageUpload from '../UI/ImageUpload';

interface SmartLinkInputProps {
  type: string;
  value: string;
  onChange: (value: string) => void;
  modalContent?: any;
  onModalContentChange?: (content: any) => void;
  internalContent?: string;
  onInternalContentChange?: (content: string) => void;
}

const SmartLinkInput: React.FC<SmartLinkInputProps> = ({
  type,
  value,
  onChange,
  modalContent,
  onModalContentChange,
  internalContent,
  onInternalContentChange
}) => {
  const [inputValue, setInputValue] = useState('');
  const linkType = linkTypes.find(t => t.id === type);

  useEffect(() => {
    if (linkType?.prefix && value.startsWith(linkType.prefix)) {
      setInputValue(value.replace(linkType.prefix, ''));
    } else {
      setInputValue(value);
    }
  }, [value, linkType]);

  const handleInputChange = (newValue: string) => {
    setInputValue(newValue);
    
    if (linkType?.prefix) {
      onChange(linkType.prefix + newValue);
    } else {
      onChange(newValue);
    }
  };

  const formatWhatsAppNumber = (number: string) => {
    const cleaned = number.replace(/\D/g, '');
    
    if (cleaned.length === 11 && cleaned.startsWith('11')) {
      return cleaned.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (cleaned.length === 10) {
      return cleaned.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    }
    
    return number;
  };

  const getInputHelperText = () => {
    switch (type) {
      case 'whatsapp':
        return 'Exemplo: 5511999999999 (código do país + DDD + número)';
      case 'phone':
        return 'Exemplo: 11999999999 (DDD + número)';
      case 'email':
        return 'Exemplo: contato@exemplo.com';
      default:
        return linkType?.description;
    }
  };

  if (type === 'modal') {
    return (
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tipo de Mídia
          </label>
          <div className="flex space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="modalType"
                value="image"
                checked={modalContent?.type === 'image'}
                onChange={(e) => onModalContentChange?.({ 
                  ...modalContent, 
                  type: e.target.value 
                })}
                className="mr-2"
              />
              Imagem
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="modalType"
                value="video"
                checked={modalContent?.type === 'video'}
                onChange={(e) => onModalContentChange?.({ 
                  ...modalContent, 
                  type: e.target.value 
                })}
                className="mr-2"
              />
              Vídeo
            </label>
          </div>
        </div>

        {modalContent?.type === 'image' && (
          <ImageUpload
            type="media"
            currentImage={modalContent?.content}
            onImageChange={(url) => onModalContentChange?.({ 
              ...modalContent, 
              content: url 
            })}
            label="Imagem do Modal"
            accept="image/*"
          />
        )}

        {modalContent?.type === 'video' && (
          <Input
            label="URL do Vídeo"
            value={modalContent?.content || ''}
            onChange={(e) => onModalContentChange?.({ 
              ...modalContent, 
              content: e.target.value 
            })}
            placeholder="https://youtube.com/watch?v=... ou arquivo de vídeo"
            helperText="YouTube, Vimeo ou link direto para vídeo"
          />
        )}

        <Input
          label="Título do Modal (opcional)"
          value={modalContent?.title || ''}
          onChange={(e) => onModalContentChange?.({ 
            ...modalContent, 
            title: e.target.value 
          })}
          placeholder="Título que aparece no modal"
        />
      </div>
    );
  }

  if (type === 'internal') {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Conteúdo Interno
        </label>
        <textarea
          className="input"
          rows={6}
          value={internalContent || ''}
          onChange={(e) => onInternalContentChange?.(e.target.value)}
          placeholder="Digite o conteúdo HTML que será exibido na seção interna..."
        />
        <p className="text-xs text-gray-500 mt-1">
          Você pode usar HTML básico: {'<p>'}, {'<br>'}, {'<strong>'}, {'<em>'}, etc.
        </p>
      </div>
    );
  }

  return (
    <Input
      label={`${linkType?.name || 'URL'}`}
      type={type === 'email' ? 'email' : type === 'phone' ? 'tel' : 'text'}
      value={type === 'whatsapp' ? formatWhatsAppNumber(inputValue) : inputValue}
      onChange={(e) => handleInputChange(e.target.value)}
      placeholder={linkType?.placeholder}
      helperText={getInputHelperText()}
      required={type !== 'internal' && type !== 'modal'}
    />
  );
};

export default SmartLinkInput;