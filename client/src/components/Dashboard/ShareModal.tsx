import React, { useState } from 'react';
import {
  LinkIcon,
  QrCodeIcon,
  ShareIcon,
  ClipboardDocumentIcon,
} from '@heroicons/react/24/outline';
import Modal from '../UI/Modal';
import Button from '../UI/Button';
import { Page } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  page: Page;
}

const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, page }) => {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);

  const getPublicUrl = () => {
    const baseUrl = window.location.origin;
    return `${baseUrl}/${user?.username}/${page.slug}`;
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(getPublicUrl());
      setCopied(true);
      toast.success('Link copiado para a área de transferência!');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error('Erro ao copiar link');
    }
  };

  const handleShare = async () => {
    const url = getPublicUrl();
    const title = page.seoTitle || page.title;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: page.seoDescription || page.description,
          url,
        });
      } catch (error) {
        // Usuário cancelou ou erro
      }
    } else {
      // Fallback para clipboard
      handleCopyLink();
    }
  };

  const generateQRCode = () => {
    const url = getPublicUrl();
    // Usando serviço gratuito de QR Code
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`;
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Compartilhar Página"
      size="md"
    >
      <div className="space-y-6">
        {/* Preview da página */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            {page.avatar ? (
              <img
                src={page.avatar}
                alt={page.name}
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                <span className="text-sm font-medium text-primary-700">
                  {page.name[0]?.toUpperCase()}
                </span>
              </div>
            )}
            <div>
              <h3 className="font-medium text-gray-900">{page.title}</h3>
              <p className="text-sm text-gray-500">{page.description}</p>
            </div>
          </div>
        </div>

        {/* URL da página */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Link da página
          </label>
          <div className="flex items-center space-x-2">
            <div className="flex-1 p-3 bg-gray-50 border border-gray-300 rounded-md text-sm text-gray-900 font-mono">
              {getPublicUrl()}
            </div>
            <Button
              variant="secondary"
              onClick={handleCopyLink}
              className={copied ? 'bg-green-100 text-green-800' : ''}
            >
              <ClipboardDocumentIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* QR Code */}
        <div className="text-center">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            QR Code
          </label>
          <div className="inline-block p-4 bg-white border border-gray-300 rounded-lg">
            <img
              src={generateQRCode()}
              alt="QR Code"
              className="w-32 h-32"
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Escaneie para acessar a página
          </p>
        </div>

        {/* Ações */}
        <div className="flex space-x-3">
          <Button
            variant="secondary"
            onClick={handleCopyLink}
            className="flex-1"
          >
            <LinkIcon className="h-4 w-4 mr-2" />
            Copiar Link
          </Button>
          
          <Button
            onClick={handleShare}
            className="flex-1"
          >
            <ShareIcon className="h-4 w-4 mr-2" />
            Compartilhar
          </Button>
        </div>

        {/* Estatísticas */}
        <div className="bg-blue-50 rounded-lg p-4">
          <h4 className="font-medium text-blue-900 mb-2">Estatísticas</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-blue-700">Visualizações:</span>
              <span className="font-medium text-blue-900 ml-2">{page.viewCount || 0}</span>
            </div>
            <div>
              <span className="text-blue-700">Links:</span>
              <span className="font-medium text-blue-900 ml-2">{page.links?.length || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ShareModal;