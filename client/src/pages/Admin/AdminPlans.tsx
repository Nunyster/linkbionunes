import React, { useState, useEffect } from 'react';
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  CheckIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { useLanguage } from '../../contexts/LanguageContext';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import Modal from '../../components/UI/Modal';
import { Plan } from '../../types';

const AdminPlans: React.FC = () => {
  const { t } = useLanguage();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [planModal, setPlanModal] = useState<{
    isOpen: boolean;
    plan: Plan | null;
    isEditing: boolean;
  }>({
    isOpen: false,
    plan: null,
    isEditing: false,
  });

  const [planForm, setPlanForm] = useState({
    name: '',
    description: '',
    price: 0,
    currency: 'USD',
    billingCycle: 'monthly' as 'monthly' | 'yearly' | 'lifetime',
    features: {
      maxPages: 1,
      maxLinksPerPage: 10,
      customDomain: false,
      analytics: false,
      customCss: false,
      removeWatermark: false,
      prioritySupport: false,
    },
    isActive: true,
    isDefault: false,
  });

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    try {
      setLoading(true);
      // Simular carregamento de planos
      const mockPlans: Plan[] = [
        {
          id: '1',
          name: 'Gratuito',
          description: 'Plano básico para começar',
          price: 0,
          currency: 'USD',
          billingCycle: 'monthly',
          features: {
            maxPages: 1,
            maxLinksPerPage: 5,
            customDomain: false,
            analytics: false,
            customCss: false,
            removeWatermark: false,
            prioritySupport: false,
          },
          isActive: true,
          isDefault: true,
          position: 0,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z',
        },
        {
          id: '2',
          name: 'Pro',
          description: 'Para usuários que querem mais recursos',
          price: 9.99,
          currency: 'USD',
          billingCycle: 'monthly',
          features: {
            maxPages: 5,
            maxLinksPerPage: 20,
            customDomain: true,
            analytics: true,
            customCss: true,
            removeWatermark: true,
            prioritySupport: false,
          },
          isActive: true,
          isDefault: false,
          position: 1,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z',
        },
      ];
      setPlans(mockPlans);
    } catch (error) {
      console.error('Erro ao carregar planos:', error);
    } finally {
      setLoading(false);
    }
  };

  const openPlanModal = (plan?: Plan) => {
    if (plan) {
      setPlanForm({
        name: plan.name,
        description: plan.description || '',
        price: plan.price,
        currency: plan.currency,
        billingCycle: plan.billingCycle,
        features: plan.features,
        isActive: plan.isActive,
        isDefault: plan.isDefault,
      });
      setPlanModal({ isOpen: true, plan, isEditing: true });
    } else {
      setPlanForm({
        name: '',
        description: '',
        price: 0,
        currency: 'USD',
        billingCycle: 'monthly',
        features: {
          maxPages: 1,
          maxLinksPerPage: 10,
          customDomain: false,
          analytics: false,
          customCss: false,
          removeWatermark: false,
          prioritySupport: false,
        },
        isActive: true,
        isDefault: false,
      });
      setPlanModal({ isOpen: true, plan: null, isEditing: false });
    }
  };

  const handleSavePlan = async () => {
    try {
      if (planModal.isEditing && planModal.plan) {
        // Atualizar plano existente
        setPlans(plans.map(p => 
          p.id === planModal.plan!.id 
            ? { ...p, ...planForm, updatedAt: new Date().toISOString() }
            : p
        ));
      } else {
        // Criar novo plano
        const newPlan: Plan = {
          id: Date.now().toString(),
          ...planForm,
          position: plans.length,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        setPlans([...plans, newPlan]);
      }

      setPlanModal({ isOpen: false, plan: null, isEditing: false });
    } catch (error) {
      console.error('Erro ao salvar plano:', error);
    }
  };

  const handleDeletePlan = async (planId: string) => {
    if (window.confirm('Tem certeza que deseja excluir este plano?')) {
      try {
        setPlans(plans.filter(p => p.id !== planId));
      } catch (error) {
        console.error('Erro ao excluir plano:', error);
      }
    }
  };

  const handleTogglePlanStatus = async (planId: string) => {
    try {
      setPlans(plans.map(plan => 
        plan.id === planId 
          ? { ...plan, isActive: !plan.isActive }
          : plan
      ));
    } catch (error) {
      console.error('Erro ao alterar status do plano:', error);
    }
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
            Gerenciar Planos
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Configure os planos de assinatura da plataforma
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          <Button onClick={() => openPlanModal()}>
            <PlusIcon className="h-4 w-4 mr-2" />
            Novo Plano
          </Button>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <div key={plan.id} className="card">
            <div className="card-body">
              {/* Plan Header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    {plan.name}
                  </h3>
                  {plan.isDefault && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      Padrão
                    </span>
                  )}
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => openPlanModal(plan)}
                    className="text-primary-600 hover:text-primary-900"
                  >
                    <PencilIcon className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDeletePlan(plan.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Price */}
              <div className="mb-4">
                <div className="flex items-baseline">
                  <span className="text-3xl font-bold text-gray-900">
                    ${plan.price}
                  </span>
                  <span className="text-sm text-gray-500 ml-1">
                    /{plan.billingCycle === 'monthly' ? 'mês' : 
                      plan.billingCycle === 'yearly' ? 'ano' : 'único'}
                  </span>
                </div>
                {plan.description && (
                  <p className="text-sm text-gray-600 mt-1">
                    {plan.description}
                  </p>
                )}
              </div>

              {/* Features */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span>Páginas:</span>
                  <span className="font-medium">
                    {plan.features.maxPages === -1 ? 'Ilimitadas' : plan.features.maxPages}
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span>Links por página:</span>
                  <span className="font-medium">
                    {plan.features.maxLinksPerPage === -1 ? 'Ilimitados' : plan.features.maxLinksPerPage}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span>Domínio personalizado:</span>
                  {plan.features.customDomain ? (
                    <CheckIcon className="h-4 w-4 text-green-500" />
                  ) : (
                    <XMarkIcon className="h-4 w-4 text-red-500" />
                  )}
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span>Analytics:</span>
                  {plan.features.analytics ? (
                    <CheckIcon className="h-4 w-4 text-green-500" />
                  ) : (
                    <XMarkIcon className="h-4 w-4 text-red-500" />
                  )}
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span>CSS personalizado:</span>
                  {plan.features.customCss ? (
                    <CheckIcon className="h-4 w-4 text-green-500" />
                  ) : (
                    <XMarkIcon className="h-4 w-4 text-red-500" />
                  )}
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center justify-between">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  plan.isActive 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {plan.isActive ? 'Ativo' : 'Inativo'}
                </span>
                
                <Button
                  size="sm"
                  variant={plan.isActive ? 'danger' : 'secondary'}
                  onClick={() => handleTogglePlanStatus(plan.id)}
                >
                  {plan.isActive ? 'Desativar' : 'Ativar'}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Plan Modal */}
      <Modal
        isOpen={planModal.isOpen}
        onClose={() => setPlanModal({ isOpen: false, plan: null, isEditing: false })}
        title={planModal.isEditing ? 'Editar Plano' : 'Novo Plano'}
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Nome do Plano"
              value={planForm.name}
              onChange={(e) => setPlanForm({ ...planForm, name: e.target.value })}
              required
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ciclo de Cobrança
              </label>
              <select
                className="input"
                value={planForm.billingCycle}
                onChange={(e) => setPlanForm({ ...planForm, billingCycle: e.target.value as any })}
              >
                <option value="monthly">Mensal</option>
                <option value="yearly">Anual</option>
                <option value="lifetime">Vitalício</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descrição
            </label>
            <textarea
              className="input"
              rows={2}
              value={planForm.description}
              onChange={(e) => setPlanForm({ ...planForm, description: e.target.value })}
              placeholder="Descrição do plano"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Preço"
              type="number"
              step="0.01"
              value={planForm.price}
              onChange={(e) => setPlanForm({ ...planForm, price: parseFloat(e.target.value) || 0 })}
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Moeda
              </label>
              <select
                className="input"
                value={planForm.currency}
                onChange={(e) => setPlanForm({ ...planForm, currency: e.target.value })}
              >
                <option value="USD">USD</option>
                <option value="BRL">BRL</option>
                <option value="EUR">EUR</option>
              </select>
            </div>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">Recursos</h4>
            
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Máximo de Páginas"
                type="number"
                value={planForm.features.maxPages}
                onChange={(e) => setPlanForm({
                  ...planForm,
                  features: {
                    ...planForm.features,
                    maxPages: parseInt(e.target.value) || 1
                  }
                })}
                helperText="-1 para ilimitado"
              />
              
              <Input
                label="Links por Página"
                type="number"
                value={planForm.features.maxLinksPerPage}
                onChange={(e) => setPlanForm({
                  ...planForm,
                  features: {
                    ...planForm.features,
                    maxLinksPerPage: parseInt(e.target.value) || 1
                  }
                })}
                helperText="-1 para ilimitado"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={planForm.features.customDomain}
                  onChange={(e) => setPlanForm({
                    ...planForm,
                    features: {
                      ...planForm.features,
                      customDomain: e.target.checked
                    }
                  })}
                  className="mr-2"
                />
                Domínio personalizado
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={planForm.features.analytics}
                  onChange={(e) => setPlanForm({
                    ...planForm,
                    features: {
                      ...planForm.features,
                      analytics: e.target.checked
                    }
                  })}
                  className="mr-2"
                />
                Analytics
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={planForm.features.customCss}
                  onChange={(e) => setPlanForm({
                    ...planForm,
                    features: {
                      ...planForm.features,
                      customCss: e.target.checked
                    }
                  })}
                  className="mr-2"
                />
                CSS personalizado
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={planForm.features.removeWatermark}
                  onChange={(e) => setPlanForm({
                    ...planForm,
                    features: {
                      ...planForm.features,
                      removeWatermark: e.target.checked
                    }
                  })}
                  className="mr-2"
                />
                Remover marca d'água
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={planForm.isActive}
                onChange={(e) => setPlanForm({ ...planForm, isActive: e.target.checked })}
                className="mr-2"
              />
              Plano ativo
            </label>
            
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={planForm.isDefault}
                onChange={(e) => setPlanForm({ ...planForm, isDefault: e.target.checked })}
                className="mr-2"
              />
              Plano padrão
            </label>
          </div>

          <div className="flex justify-end space-x-3">
            <Button
              variant="secondary"
              onClick={() => setPlanModal({ isOpen: false, plan: null, isEditing: false })}
            >
              Cancelar
            </Button>
            <Button onClick={handleSavePlan}>
              {planModal.isEditing ? 'Atualizar' : 'Criar'} Plano
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AdminPlans;