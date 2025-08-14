import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  PlusIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
} from '@heroicons/react/24/outline';
import { useLanguage } from '../../contexts/LanguageContext';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import Modal from '../../components/UI/Modal';
import PageCard from '../../components/Dashboard/PageCard';
import EmptyState from '../../components/Dashboard/EmptyState';
import ShareModal from '../../components/Dashboard/ShareModal';
import PageStats from '../../components/Dashboard/PageStats';
import { pageService } from '../../services/pageService';
import { Page } from '../../types';
import toast from 'react-hot-toast';

const Pages: React.FC = () => {
  const { t } = useLanguage();
  const [pages, setPages] = useState<Page[]>([]);
  const [filteredPages, setFilteredPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; page: Page | null }>({
    isOpen: false,
    page: null,
  });

  const [shareModal, setShareModal] = useState<{ isOpen: boolean; page: Page | null }>({
    isOpen: false,
    page: null,
  });

  useEffect(() => {
    loadPages();
  }, []);

  useEffect(() => {
    filterPages();
  }, [pages, searchTerm, statusFilter]);

  const loadPages = async () => {
    try {
      setLoading(true);
      const data = await pageService.getPages();
      setPages(data);
    } catch (error) {
      toast.error('Erro ao carregar páginas');
    } finally {
      setLoading(false);
    }
  };

  const filterPages = () => {
    let filtered = pages;

    // Filtro por busca
    if (searchTerm) {
      filtered = filtered.filter(page =>
        page.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        page.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
        page.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtro por status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(page => {
        switch (statusFilter) {
          case 'active':
            return page.isActive;
          case 'inactive':
            return !page.isActive;
          case 'public':
            return page.isPublic;
          case 'private':
            return !page.isPublic;
          default:
            return true;
        }
      });
    }

    setFilteredPages(filtered);
  };

  const handleDeletePage = async (page: Page) => {
    try {
      await pageService.deletePage(page.id);
      setPages(pages.filter(p => p.id !== page.id));
      setDeleteModal({ isOpen: false, page: null });
      toast.success('Página deletada com sucesso');
    } catch (error) {
      toast.error('Erro ao deletar página');
    }
  };

  const handleDuplicatePage = async (page: Page) => {
    try {
      const duplicatedPage = await pageService.duplicatePage(page.id);
      setPages([duplicatedPage, ...pages]);
      toast.success('Página duplicada com sucesso');
    } catch (error) {
      toast.error('Erro ao duplicar página');
    }
  };

  const handleSharePage = (page: Page) => {
    setShareModal({ isOpen: true, page });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            {t('pages.title')}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Gerencie suas páginas LinkBio • {pages.length} página(s) criada(s)
          </p>
        </div>
        <div className="mt-4 flex space-x-3 md:mt-0 md:ml-4">
          <Link to="/pages/new">
            <Button>
              <PlusIcon className="h-4 w-4 mr-2" />
              {t('pages.create')}
            </Button>
          </Link>
        </div>
      </div>

      {/* Filters */}
      {pages.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar páginas..."
                className="input pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="sm:w-48">
            <select
              className="input"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Todas as páginas</option>
              <option value="active">Páginas ativas</option>
              <option value="inactive">Páginas inativas</option>
              <option value="public">Páginas públicas</option>
              <option value="private">Páginas privadas</option>
            </select>
          </div>
        </div>
      )}

      {/* Statistics */}
      <PageStats pages={pages} />

      {/* Pages Grid */}
      {filteredPages.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPages.map((page) => (
            <PageCard
              key={page.id}
              page={page}
              onDelete={(page) => setDeleteModal({ isOpen: true, page })}
              onDuplicate={handleDuplicatePage}
              onShare={handleSharePage}
            />
          ))}
        </div>
      ) : pages.length > 0 ? (
        <div className="text-center py-12">
          <MagnifyingGlassIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            Nenhuma página encontrada
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Tente ajustar os filtros de busca
          </p>
          <div className="mt-6">
            <Button
              variant="secondary"
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
              }}
            >
              Limpar filtros
            </Button>
          </div>
        </div>
      ) : (
        <EmptyState
          title="Nenhuma página criada"
          description="Comece criando sua primeira página LinkBio"
          actionText={t('pages.create')}
          actionLink="/pages/new"
        />
      )}

      {/* Delete Modal */}
      <Modal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, page: null })}
        title="Confirmar Exclusão"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-500">
            Tem certeza que deseja excluir a página "{deleteModal.page?.name}"?
            Esta ação não pode ser desfeita e todos os links e estatísticas serão perdidos.
          </p>
          <div className="bg-red-50 border border-red-200 rounded-md p-3">
            <div className="flex">
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">
                  Atenção
                </h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>Esta ação irá:</p>
                  <ul className="list-disc list-inside mt-1">
                    <li>Excluir permanentemente a página</li>
                    <li>Remover todos os links associados</li>
                    <li>Apagar todas as estatísticas</li>
                    <li>Tornar a URL indisponível</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="flex space-x-3 justify-end">
            <Button
              variant="secondary"
              onClick={() => setDeleteModal({ isOpen: false, page: null })}
            >
              Cancelar
            </Button>
            <Button
              variant="danger"
              onClick={() => deleteModal.page && handleDeletePage(deleteModal.page)}
            >
              Sim, excluir página
            </Button>
          </div>
        </div>
      </Modal>

      {/* Share Modal */}
      {shareModal.page && (
        <ShareModal
          isOpen={shareModal.isOpen}
          onClose={() => setShareModal({ isOpen: false, page: null })}
          page={shareModal.page}
        />
      )}
    </div>
  );
};

export default Pages;