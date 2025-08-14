import React, { useState, useRef } from 'react';
import { PhotoIcon, XMarkIcon } from '@heroicons/react/24/outline';
import Button from './Button';
import LoadingSpinner from './LoadingSpinner';
import toast from 'react-hot-toast';
import axios from 'axios';

interface ImageUploadProps {
  type: 'avatar' | 'thumbnail' | 'background' | 'media';
  currentImage?: string;
  onImageChange: (url: string) => void;
  className?: string;
  label?: string;
  accept?: string;
  maxSize?: number; // em MB
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  type,
  currentImage,
  onImageChange,
  className = '',
  label,
  accept = 'image/*',
  maxSize = 5
}) => {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validar tamanho
    if (file.size > maxSize * 1024 * 1024) {
      toast.error(`Arquivo muito grande. Máximo ${maxSize}MB`);
      return;
    }

    // Validar tipo
    if (!file.type.startsWith('image/')) {
      toast.error('Apenas imagens são permitidas');
      return;
    }

    // Mostrar preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Upload
    await uploadFile(file);
  };

  const uploadFile = async (file: File) => {
    try {
      setUploading(true);
      
      const formData = new FormData();
      formData.append(type, file);

      const response = await axios.post(`/api/upload/${type}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      onImageChange(response.data.url);
      toast.success('Imagem enviada com sucesso!');
    } catch (error: any) {
      console.error('Erro no upload:', error);
      const message = error.response?.data?.message || 'Erro ao enviar imagem';
      toast.error(message);
      setPreview(currentImage || null);
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveImage = () => {
    setPreview(null);
    onImageChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getUploadAreaStyle = () => {
    switch (type) {
      case 'avatar':
        return 'w-32 h-32 rounded-full';
      case 'thumbnail':
        return 'w-16 h-16 rounded-lg';
      case 'background':
        return 'w-full h-32 rounded-lg';
      default:
        return 'w-full h-48 rounded-lg';
    }
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      
      <div className="relative">
        {preview ? (
          <div className={`relative ${getUploadAreaStyle()} overflow-hidden border-2 border-gray-200`}>
            <img
              src={preview}
              alt="Preview"
              className="w-full h-full object-cover"
            />
            
            {/* Overlay com ações */}
            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
              >
                Alterar
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={handleRemoveImage}
                disabled={uploading}
              >
                <XMarkIcon className="h-4 w-4" />
              </Button>
            </div>
            
            {uploading && (
              <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center">
                <LoadingSpinner size="sm" />
              </div>
            )}
          </div>
        ) : (
          <div
            className={`${getUploadAreaStyle()} border-2 border-dashed border-gray-300 hover:border-primary-400 transition-colors cursor-pointer flex flex-col items-center justify-center text-gray-500 hover:text-primary-600`}
            onClick={() => fileInputRef.current?.click()}
          >
            {uploading ? (
              <LoadingSpinner size="sm" />
            ) : (
              <>
                <PhotoIcon className="h-8 w-8 mb-2" />
                <span className="text-sm font-medium">
                  {type === 'avatar' && 'Adicionar foto'}
                  {type === 'thumbnail' && 'Ícone'}
                  {type === 'background' && 'Imagem de fundo'}
                  {type === 'media' && 'Adicionar mídia'}
                </span>
                <span className="text-xs text-gray-400 mt-1">
                  Máx. {maxSize}MB
                </span>
              </>
            )}
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileSelect}
        className="hidden"
        disabled={uploading}
      />
      
      {type === 'background' && (
        <p className="text-xs text-gray-500">
          Recomendado: 1920x1080px ou maior
        </p>
      )}
    </div>
  );
};

export default ImageUpload;