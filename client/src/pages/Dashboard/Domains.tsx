import React, { useState, useEffect } from 'react';
import {
  PlusIcon,
  GlobeAltIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  ShoppingCartIcon,
} from '@heroicons/react/24/outline';
import { useLanguage } from '../../contexts/LanguageContext';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import Modal from '../../components/UI/Modal';
import { Domain } from '../../types';
import toast from 'react-hot-toast';

const Domains: React.FC = () => {
  const { t } = useLanguage();
  const [domains, setDomains] = useState<Domain[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [addModal, setAddModal] = useState(false);
  const [buyModal, setBuyModal] = useState(false);
  const [dnsModal, setDnsModal] = useState<{ isOpen: boolean; domain: Domain | null }>({
    isOpen: false,
    domain: null,
  });

  const [domainForm, setDomainForm] = useState('');
  const [buyForm, setBuyForm] = useState({
    domain: '',
    years: 1,
    available: false,
    price: 0,
    checking: false,
  });

  useEffect(() => {
    loadDomains();
  }, []);

  const loadDomains = async () => {
    try {
      setLoading(true);
      // Simular carregamento de domínios
      const mockDomains: Domain[] = [
        {
          id: '1',
          userId: 'user1',
          domain: 'meusite.com',
          status: 'active',
          registrar: 'namecheap',
          registrationDate: '2024-01-15',
          expirationDate: '2025-01-15',
          autoRenew: true,
          dnsConfigured: true,
          sslEnabled: true,
          price: 12.99,
          currency: 'USD',
          createdAt: '2024-01-15',
          updatedAt: '2024-01-15',
        },
      ];
      setDomains(mockDomains);
    } catch (error) {
      toast.error('Erro ao carregar domínios');
    } finally {
      setLoading(false);
    }
  };

  const handleAddDomain = async () => {
    if (!domainForm.trim()) return;

    try {
      // Simular adição de domínio
      const newDomain: Domain = {
        id: Date.now().toString(),
        userId: 'user1',
        domain: domainForm,
        status: 'pending',
        autoRenew: false,
        dnsConfigured: false,
        sslEnabled: false,
        currency: 'USD',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setDomains([...domains, newDomain]);
      setDomainForm('');
      setAddModal(false);
      toast.success('Domínio adicionado com sucesso');
    } catch (error) {
      toast.error('Erro ao adicionar domínio');
    }
  };

  const checkDomainAvailability = async () => {
    if (!buyForm.domain.trim()) return;

    try {
      setBuyForm({ ...buyForm, checking: true });
      
      // Simular verificação de disponibilidade
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const available = Math.random() > 0.5;
      setBuyForm({
        ...buyForm,
        available,
        price: available ? 12.99 : 0,
        checking: false,
      });

      if (!available) {
        toast.error('Domínio não está disponível');
      }
    } catch (error) {
      setBuyForm({ ...buyForm, checking: false });
      toast.error('Erro ao verificar disponibilidade');
    }
  };

  const handleBuyDomain = async () => {
    try {
      // Simular compra de domínio
      const newDomain: Domain = {
        id: Date.now().toString(),
        userId: 'user1',
        domain: buyForm.domain,
        status: 'active',
        registrar: 'namecheap',
        registrationDate: new Date().toISOString(),
        expirationDate: new Date(Date.now() + buyForm.years * 365 * 24 * 60 * 60 * 1000).toISOString(),
        autoRenew: true,
        dnsConfigured: false,
        sslEnabled: false,
        price: buyForm.price * buyForm.years,
        currency: 'USD',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setDomains([...domains, newDomain]);
      setBuyForm({ domain: '', years: 1, available: false, price: 0, checking: false });
      setBuyModal(false);
      toast.success('Domínio comprado com sucesso!');
    } catch (error) {
      toast.error('Erro ao comprar domínio');
    }
  };

  const getStatusIcon = (status: Domain['status']) => {
    switch (status) {
      case 'active':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'pending':
        return <ClockIcon className="h-5 w-5 text-yellow-500" />;
      case 'expired':
      case 'cancelled':
        return <XCircleIcon className="h-5 w-5 text-red-500" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusText = (status: Domain['status']) => {
    switch (status) {
      case 'active':
        return 'Ativo';
      case 'pending':
        return 'Pendente';
      case 'expired':
        return 'Expirado';
      case 'cancelled':
        return 'Cancelado';
      default:
        return 'Desconhecido';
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
            {t('domains.title')}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Gerencie seus domínios personalizados
          </p>
        </div>
        <div className="mt-4 flex space-x-3 md:mt-0 md:ml-4">
          <Button variant="secondary" onClick={() => setAddModal(true)}>
            <PlusIcon className="h-4 w-4 mr-2" />
            Adicionar Domínio
          </Button>
          <Button onClick={() => setBuyModal(true)}>
            <ShoppingCartIcon className="h-4 w-4 mr-2" />
            Comprar Domínio
          </Button>
        </div>
      </div>

      {/* Domains List */}
      {domains.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {domains.map((domain) => (
            <div key={domain.id} className="card">
              <div className="card-body">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <GlobeAltIcon className="h-8 w-8 text-primary-600" />
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">
                        {domain.domain}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          {getStatusIcon(domain.status)}
                          <span>{getStatusText(domain.status)}</span>
                        </div>
                        {domain.registrar && (
                          <span>Registrador: {domain.registrar}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setDnsModal({ isOpen: true, domain })}
                    >
                      Configurar DNS
                    </Button>
                  </div>
                </div>

                {/* Domain Details */}
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-500">DNS:</span>
                    <span className={`ml-2 ${domain.dnsConfigured ? 'text-green-600' : 'text-red-600'}`}>
                      {domain.dnsConfigured ? 'Configurado' : 'Não configurado'}
                    </span>
                  </div>
                  
                  <div>
                    <span className="font-medium text-gray-500">SSL:</span>
                    <span className={`ml-2 ${domain.sslEnabled ? 'text-green-600' : 'text-red-600'}`}>
                      {domain.sslEnabled ? 'Ativo' : 'Inativo'}
                    </span>
                  </div>

                  {domain.expirationDate && (
                    <div>
                      <span className="font-medium text-gray-500">Expira em:</span>
                      <span className="ml-2 text-gray-900">
                        {new Date(domain.expirationDate).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  )}

                  {domain.price && (
                    <div>
                      <span className="font-medium text-gray-500">Preço:</span>
                      <span className="ml-2 text-gray-900">
                        ${domain.price}/{domain.currency}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <GlobeAltIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            Nenhum domínio configurado
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Adicione um domínio personalizado para sua página
          </p>
          <div className="mt-6 flex justify-center space-x-3">
            <Button variant="secondary" onClick={() => setAddModal(true)}>
              Adicionar Domínio Existente
            </Button>
            <Button onClick={() => setBuyModal(true)}>
              Comprar Novo Domínio
            </Button>
          </div>
        </div>
      )}

      {/* Add Domain Modal */}
      <Modal
        isOpen={addModal}
        onClose={() => setAddModal(false)}
        title="Adicionar Domínio Existente"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Adicione um domínio que você já possui para usar com suas páginas LinkBio.
          </p>
          
          <Input
            label="Domínio"
            value={domainForm}
            onChange={(e) => setDomainForm(e.target.value)}
            placeholder="exemplo.com"
            required
          />

          <div className="flex justify-end space-x-3">
            <Button variant="secondary" onClick={() => setAddModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleAddDomain}>
              Adicionar Domínio
            </Button>
          </div>
        </div>
      </Modal>

      {/* Buy Domain Modal */}
      <Modal
        isOpen={buyModal}
        onClose={() => setBuyModal(false)}
        title="Comprar Novo Domínio"
        size="lg"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Compre um novo domínio diretamente através da nossa plataforma.
          </p>
          
          <div className="flex space-x-2">
            <Input
              label="Domínio"
              value={buyForm.domain}
              onChange={(e) => setBuyForm({ ...buyForm, domain: e.target.value })}
              placeholder="meusite.com"
              className="flex-1"
            />
            <div className="flex items-end">
              <Button
                variant="secondary"
                onClick={checkDomainAvailability}
                loading={buyForm.checking}
                disabled={!buyForm.domain.trim()}
              >
                Verificar
              </Button>
            </div>
          </div>

          {buyForm.available && (
            <div className="bg-green-50 border border-green-200 rounded-md p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-800">
                    ✅ Domínio disponível!
                  </p>
                  <p className="text-sm text-green-600">
                    ${buyForm.price}/ano
                  </p>
                </div>
                
                <div className="flex items-center space-x-2">
                  <select
                    className="input text-sm"
                    value={buyForm.years}
                    onChange={(e) => setBuyForm({ ...buyForm, years: parseInt(e.target.value) })}
                  >
                    <option value={1}>1 ano</option>
                    <option value={2}>2 anos</option>
                    <option value={3}>3 anos</option>
                    <option value={5}>5 anos</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-3 text-sm text-green-700">
                <p>Total: ${(buyForm.price * buyForm.years).toFixed(2)}</p>
              </div>
            </div>
          )}

          <div className="flex justify-end space-x-3">
            <Button variant="secondary" onClick={() => setBuyModal(false)}>
              Cancelar
            </Button>
            <Button
              onClick={handleBuyDomain}
              disabled={!buyForm.available}
            >
              Comprar Domínio
            </Button>
          </div>
        </div>
      </Modal>

      {/* DNS Instructions Modal */}
      <Modal
        isOpen={dnsModal.isOpen}
        onClose={() => setDnsModal({ isOpen: false, domain: null })}
        title="Configuração DNS"
        size="lg"
      >
        {dnsModal.domain && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Configure os registros DNS para o domínio <strong>{dnsModal.domain.domain}</strong>:
            </p>

            <div className="bg-gray-50 rounded-md p-4">
              <h4 className="font-medium text-gray-900 mb-3">Registros DNS necessários:</h4>
              
              <div className="space-y-2 text-sm font-mono">
                <div className="grid grid-cols-4 gap-2 font-semibold text-gray-700">
                  <span>Tipo</span>
                  <span>Nome</span>
                  <span>Valor</span>
                  <span>TTL</span>
                </div>
                
                <div className="grid grid-cols-4 gap-2">
                  <span>A</span>
                  <span>@</span>
                  <span>192.168.1.100</span>
                  <span>3600</span>
                </div>
                
                <div className="grid grid-cols-4 gap-2">
                  <span>CNAME</span>
                  <span>www</span>
                  <span>{dnsModal.domain.domain}</span>
                  <span>3600</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
              <h4 className="font-medium text-blue-900 mb-2">Instruções:</h4>
              <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                <li>Acesse o painel de controle do seu registrador de domínios</li>
                <li>Navegue até a seção de DNS ou Nameservers</li>
                <li>Adicione os registros DNS listados acima</li>
                <li>Aguarde até 48 horas para propagação completa</li>
                <li>Clique em "Verificar DNS" para confirmar a configuração</li>
              </ol>
            </div>

            <div className="flex justify-end space-x-3">
              <Button variant="secondary" onClick={() => setDnsModal({ isOpen: false, domain: null })}>
                Fechar
              </Button>
              <Button>
                Verificar DNS
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Domains;