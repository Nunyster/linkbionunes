import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  PlusIcon,
  EyeIcon,
  Bars3Icon,
  PencilIcon,
  TrashIcon,
  PhotoIcon,
} from '@heroicons/react/24/outline';

import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import Modal from '../../components/UI/Modal';
import { pageService, linkService } from '../../services/pageService';
import { Page, Link } from '../../types';
import toast from 'react-hot-toast';
import ImageUpload from '../../components/UI/ImageUpload';
import LinkTypeSelector from '../../components/Dashboard/LinkTypeSelector';
import SmartLinkInput from '../../components/Dashboard/SmartLinkInput';
import ThemeSelector, { Theme } from '../../components/Dashboard/ThemeSelector';
import ButtonStyleEditor from '../../components/Dashboard/ButtonStyleEditor';
import AnalyticsSettings from '../../components/Dashboard/AnalyticsSettings';
import Tabs from '../../components/UI/Tabs';

// Sortable Link Item Component
const SortableLinkItem: React.FC<{
  link: Link;
  onEdit: (link: Link) => void;
  onDelete: (linkId: string) => void;
}> = ({ link, onEdit, onDelete }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: link.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-2 ${
        isDragging ? 'shadow-lg' : ''
      }`}
    >
      <div className="flex items-center space-x-3">
        <div
          {...attributes}
          {...listeners}
          className="cursor-move text-gray-400"
        >
          <Bars3Icon className="h-5 w-5" />
        </div>
        {link.thumbnail && (
          <img
            src={link.thumbnail}
            alt=""
            className="h-8 w-8 rounded object-cover"
          />
        )}
        <div>
          <p className="font-medium text-gray-900">{link.title}</p>
          <p className="text-sm text-gray-500">{link.url}</p>
        </div>
      </div>
      <div className="flex space-x-2">
        <button
          onClick={() => onEdit(link)}
          className="text-primary-600 hover:text-primary-900"
        >
          <PencilIcon className="h-4 w-4" />
        </button>
        <button
          onClick={() => onDelete(link.id)}
          className="text-red-600 hover:text-red-900"
        >
          <TrashIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

const PageEditor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  
  const [page, setPage] = useState<Page | null>(null);
  const [links, setLinks] = useState<Link[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  
  const [linkModal, setLinkModal] = useState<{
    isOpen: boolean;
    link: Link | null;
    isEditing: boolean;
  }>({
    isOpen: false,
    link: null,
    isEditing: false,
  });

  const [linkForm, setLinkForm] = useState({
    title: '',
    url: '',
    description: '',
    type: 'external' as 'external' | 'internal' | 'modal' | 'whatsapp' | 'phone' | 'email',
    icon: '',
    thumbnail: '',
    modalContent: null as any,
    internalContent: '',
  });

  useEffect(() => {
    if (id && id !== 'new') {
      loadPage();
    } else {
      setLoading(false);
      // Inicializar nova página
      setPage({
        id: '',
        userId: '',
        name: 'Minha Nova Página',
        slug: 'minha-nova-pagina',
        title: 'Minha Nova Página',
        description: 'Descrição da minha página',
        backgroundColor: '#ffffff',
        textColor: '#000000',
        buttonStyle: {
          backgroundColor: '#000000',
          textColor: '#ffffff',
          borderRadius: '8px',
          fontSize: '16px',
          padding: '12px 24px',
        },
        isActive: true,
        isPublic: true,
        viewCount: 0,
        socialLinks: {},
        createdAt: '',
        updatedAt: '',
      });
    }
  }, [id]);

  const loadPage = async () => {
    try {
      setLoading(true);
      if (id) {
        const pageData = await pageService.getPage(id);
        setPage(pageData);
        setLinks(pageData.links || []);
      }
    } catch (error) {
      toast.error('Erro ao carregar página');
      navigate('/pages');
    } finally {
      setLoading(false);
    }
  };

  const handleSavePage = async () => {
    if (!page) return;

    // Validação básica
    if (!page.name || !page.slug || !page.title) {
      toast.error('Por favor, preencha os campos obrigatórios: Nome, URL e Título');
      return;
    }

    try {
      setSaving(true);
      let savedPage;
      
      console.log('Salvando página:', { id, pageId: page.id, isNew: id === 'new' });
      
      if (id === 'new' || !page.id) {
        // Criar nova página
        const { id: pageId, ...pageData } = page;
        savedPage = await pageService.createPage(pageData);
        navigate(`/pages/${savedPage.id}/edit`, { replace: true });
        toast.success('Página criada com sucesso');
      } else {
        // Atualizar página existente
        savedPage = await pageService.updatePage(page.id, page);
        toast.success('Página atualizada com sucesso');
      }
      
      setPage(savedPage);
    } catch (error: any) {
      console.error('Erro ao salvar página:', error);
      const message = error.response?.data?.message || 'Erro ao salvar página';
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  const handlePageChange = (field: string, value: any) => {
    if (!page) return;
    console.log('Updating page field:', field, 'with value:', value);
    setPage({ ...page, [field]: value });
  };

  const handleThemeSelect = (theme: Theme) => {
    if (!page) return;
    
    setPage({
      ...page,
      backgroundColor: theme.backgroundColor,
      textColor: theme.textColor,
      buttonStyle: theme.buttonStyle,
      theme: theme.id
    });
    
    toast.success(`Tema "${theme.name}" aplicado!`);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = links.findIndex((link) => link.id === active.id);
    const newIndex = links.findIndex((link) => link.id === over.id);

    const newLinks = arrayMove(links, oldIndex, newIndex);
    setLinks(newLinks);

    // Salvar nova ordem no backend
    try {
      const linkIds = newLinks.map(link => link.id);
      await linkService.reorderLinks(page!.id, linkIds);
    } catch (error) {
      toast.error('Erro ao reordenar links');
      // Reverter mudança em caso de erro
      loadPage();
    }
  };

  const openLinkModal = (link?: Link) => {
    if (link) {
      setLinkForm({
        title: link.title,
        url: link.url || '',
        description: link.description || '',
        type: link.type as any,
        icon: link.icon || '',
        thumbnail: link.thumbnail || '',
        modalContent: link.modalContent || null,
        internalContent: link.internalContent || '',
      });
      setLinkModal({ isOpen: true, link, isEditing: true });
    } else {
      setLinkForm({
        title: '',
        url: '',
        description: '',
        type: 'external',
        icon: '',
        thumbnail: '',
        modalContent: null,
        internalContent: '',
      });
      setLinkModal({ isOpen: true, link: null, isEditing: false });
    }
  };

  const handleSaveLink = async () => {
    if (!page) return;

    // Verificar se a página foi salva antes de adicionar links
    if (!page.id || page.id === '') {
      toast.error('Salve a página primeiro antes de adicionar links');
      return;
    }

    try {
      let savedLink: Link;
      
      if (linkModal.isEditing && linkModal.link) {
        savedLink = await linkService.updateLink(linkModal.link.id, {
          ...linkForm,
          pageId: page.id,
        });
        setLinks(links.map(l => l.id === savedLink.id ? savedLink : l));
      } else {
        savedLink = await linkService.createLink({
          ...linkForm,
          pageId: page.id,
        });
        setLinks([...links, savedLink]);
      }

      setLinkModal({ isOpen: false, link: null, isEditing: false });
      toast.success(linkModal.isEditing ? 'Link atualizado' : 'Link criado');
    } catch (error: any) {
      console.error('Erro ao salvar link:', error);
      const message = error.response?.data?.message || 
                     error.response?.data?.errors?.[0]?.msg || 
                     'Erro ao salvar link';
      toast.error(message);
    }
  };

  const handleDeleteLink = async (linkId: string) => {
    try {
      await linkService.deleteLink(linkId);
      setLinks(links.filter(l => l.id !== linkId));
      toast.success('Link deletado');
    } catch (error) {
      toast.error('Erro ao deletar link');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!page) {
    return <div>Página não encontrada</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
        {/* Editor */}
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              {id === 'new' ? 'Nova Página' : 'Editar Página'}
            </h1>
            <div className="flex space-x-3">
              <Button
                variant="secondary"
                onClick={() => setPreviewMode(!previewMode)}
              >
                <EyeIcon className="h-4 w-4 mr-2" />
                Preview
              </Button>
              <Button onClick={handleSavePage} loading={saving}>
                Salvar
              </Button>
            </div>
          </div>

          {/* Page Settings */}
          <div className="card">
            <Tabs
              tabs={[
                {
                  id: 'basic',
                  label: 'Básico',
                  content: (
                    <div className="space-y-4">
                      <Input
                        label="Nome da Página"
                        value={page.name}
                        onChange={(e) => handlePageChange('name', e.target.value)}
                        required
                      />
                      
                      <Input
                        label="URL (slug)"
                        value={page.slug}
                        onChange={(e) => handlePageChange('slug', e.target.value)}
                        helperText="URL amigável para sua página"
                        required
                      />
                      
                      <Input
                        label="Título"
                        value={page.title}
                        onChange={(e) => handlePageChange('title', e.target.value)}
                        required
                      />
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Descrição
                        </label>
                        <textarea
                          className="input"
                          rows={3}
                          value={page.description || ''}
                          onChange={(e) => handlePageChange('description', e.target.value)}
                          placeholder="Descrição da sua página"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <ImageUpload
                          type="avatar"
                          currentImage={page.avatar}
                          onImageChange={(url) => handlePageChange('avatar', url)}
                          label="Foto de Perfil"
                        />
                        
                        <ImageUpload
                          type="background"
                          currentImage={page.backgroundImage}
                          onImageChange={(url) => handlePageChange('backgroundImage', url)}
                          label="Imagem de Fundo"
                        />
                        
                        {/* Debug info */}
                        {page.backgroundImage && (
                          <div className="text-xs text-gray-500 mt-1">
                            Imagem atual: {page.backgroundImage}
                          </div>
                        )}
                      </div>
                    </div>
                  )
                },
                {
                  id: 'design',
                  label: 'Design',
                  content: (
                    <div className="space-y-6">
                      <ThemeSelector
                        selectedTheme={page.theme}
                        onThemeSelect={handleThemeSelect}
                      />

                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          label="Cor de Fundo"
                          type="color"
                          value={page.backgroundColor}
                          onChange={(e) => handlePageChange('backgroundColor', e.target.value)}
                        />
                        
                        <Input
                          label="Cor do Texto"
                          type="color"
                          value={page.textColor}
                          onChange={(e) => handlePageChange('textColor', e.target.value)}
                        />
                      </div>

                      <ButtonStyleEditor
                        buttonStyle={page.buttonStyle || {
                          backgroundColor: '#000000',
                          textColor: '#ffffff',
                          borderRadius: '8px',
                          fontSize: '16px',
                          padding: '12px 24px'
                        }}
                        onChange={(style) => handlePageChange('buttonStyle', style)}
                      />
                    </div>
                  )
                },
                {
                  id: 'analytics',
                  label: 'Analytics & SEO',
                  content: (
                    <AnalyticsSettings
                      analytics={page.analyticsConfig || {}}
                      onChange={(analyticsConfig) => handlePageChange('analyticsConfig', analyticsConfig)}
                    />
                  )
                }
              ]}
              defaultTab="basic"
            />
          </div>

          {/* Links */}
          <div className="card">
            <div className="card-header">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Links</h3>
                <Button 
                  size="sm" 
                  onClick={() => openLinkModal()}
                  disabled={!page.id || page.id === ''}
                >
                  <PlusIcon className="h-4 w-4 mr-2" />
                  Adicionar Link
                </Button>
              </div>
            </div>
            <div className="card-body">
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={links.map(link => link.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div>
                    {links.map((link) => (
                      <SortableLinkItem
                        key={link.id}
                        link={link}
                        onEdit={openLinkModal}
                        onDelete={handleDeleteLink}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>

              {links.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-500">Nenhum link adicionado ainda</p>
                  <Button
                    size="sm"
                    className="mt-2"
                    onClick={() => openLinkModal()}
                    disabled={!page.id || page.id === ''}
                  >
                    Adicionar Primeiro Link
                  </Button>
                  {(!page.id || page.id === '') && (
                    <p className="text-xs text-gray-400 mt-2">
                      Salve a página primeiro para adicionar links
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="xl:sticky xl:top-6">
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-medium">Preview</h3>
            </div>
            <div className="card-body p-4">
              <div 
                className="page-preview mx-auto"
                style={{ 
                  backgroundColor: page.backgroundImage ? 'transparent' : page.backgroundColor,
                  color: page.textColor,
                  backgroundImage: page.backgroundImage ? `url(${page.backgroundImage})` : 'none',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}
              >
                {page.backgroundImage && (
                  <div 
                    className="absolute inset-0 bg-black bg-opacity-20 rounded-2xl"
                    style={{ zIndex: 1 }}
                  />
                )}
                <div className="page-preview-header relative" style={{ zIndex: 2 }}>
                  {page.avatar ? (
                    <img
                      src={page.avatar}
                      alt={page.name}
                      className="page-preview-avatar"
                    />
                  ) : (
                    <div className="page-preview-avatar bg-gray-200 flex items-center justify-center">
                      <PhotoIcon className="h-8 w-8 text-gray-400" />
                    </div>
                  )}
                  <h2 className="text-xl font-bold px-2">{page.title || 'Título da Página'}</h2>
                  {page.description && (
                    <p className="text-sm opacity-75 mt-2 px-2">{page.description}</p>
                  )}
                </div>
                
                <div className="page-preview-links relative" style={{ zIndex: 2 }}>
                  {links.map((link) => (
                    <div
                      key={link.id}
                      className="link-button"
                      style={{
                        backgroundColor: page.buttonStyle.backgroundColor,
                        color: page.buttonStyle.textColor,
                        borderRadius: page.buttonStyle.borderRadius,
                        fontSize: page.buttonStyle.fontSize,
                        padding: page.buttonStyle.padding,
                      }}
                    >
                      <div className="flex items-center justify-center space-x-2 w-full">
                        {link.thumbnail && (
                          <img
                            src={link.thumbnail}
                            alt=""
                            className="h-5 w-5 rounded object-cover flex-shrink-0"
                          />
                        )}
                        <span className="truncate flex-1 text-center">{link.title}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Link Modal */}
      <Modal
        isOpen={linkModal.isOpen}
        onClose={() => setLinkModal({ isOpen: false, link: null, isEditing: false })}
        title={linkModal.isEditing ? 'Editar Link' : 'Adicionar Link'}
        size="lg"
      >
        <div className="space-y-4">
          <Input
            label="Título do Link"
            value={linkForm.title}
            onChange={(e) => setLinkForm({ ...linkForm, title: e.target.value })}
            required
          />
          
          <LinkTypeSelector
            selectedType={linkForm.type}
            onTypeChange={(type) => setLinkForm({ ...linkForm, type: type as any })}
          />

          <SmartLinkInput
            type={linkForm.type}
            value={linkForm.url}
            onChange={(url) => setLinkForm({ ...linkForm, url })}
            modalContent={linkForm.modalContent}
            onModalContentChange={(content) => setLinkForm({ ...linkForm, modalContent: content })}
            internalContent={linkForm.internalContent}
            onInternalContentChange={(content) => setLinkForm({ ...linkForm, internalContent: content })}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descrição (opcional)
            </label>
            <textarea
              className="input"
              rows={2}
              value={linkForm.description}
              onChange={(e) => setLinkForm({ ...linkForm, description: e.target.value })}
              placeholder="Descrição do link"
            />
          </div>

          <ImageUpload
            type="thumbnail"
            currentImage={linkForm.thumbnail}
            onImageChange={(url) => setLinkForm({ ...linkForm, thumbnail: url })}
            label="Ícone do Link"
            maxSize={2}
          />

          <div className="flex justify-end space-x-3">
            <Button
              variant="secondary"
              onClick={() => setLinkModal({ isOpen: false, link: null, isEditing: false })}
            >
              Cancelar
            </Button>
            <Button onClick={handleSaveLink}>
              {linkModal.isEditing ? 'Atualizar' : 'Criar'} Link
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default PageEditor;