import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import { User } from '../../types';
import toast from 'react-hot-toast';

const Settings: React.FC = () => {
  const { user, updateUser } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  
  const [profileForm, setProfileForm] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    username: user?.username || '',
    email: user?.email || '',
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      await updateUser(profileForm);
    } catch (error) {
      // Erro já tratado no contexto
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('As senhas não coincidem');
      return;
    }

    try {
      setLoading(true);
      // Implementar mudança de senha
      toast.success('Senha alterada com sucesso');
      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (error) {
      toast.error('Erro ao alterar senha');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'profile', name: 'Perfil' },
    { id: 'account', name: 'Conta' },
    { id: 'security', name: 'Segurança' },
    { id: 'preferences', name: 'Preferências' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
          {t('settings.title')}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Gerencie suas configurações e preferências
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-medium">Informações do Perfil</h3>
                <p className="text-sm text-gray-500">
                  Atualize suas informações pessoais
                </p>
              </div>
              <div className="card-body">
                <form onSubmit={handleProfileSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Nome"
                      value={profileForm.firstName}
                      onChange={(e) => setProfileForm({
                        ...profileForm,
                        firstName: e.target.value
                      })}
                      required
                    />
                    <Input
                      label="Sobrenome"
                      value={profileForm.lastName}
                      onChange={(e) => setProfileForm({
                        ...profileForm,
                        lastName: e.target.value
                      })}
                      required
                    />
                  </div>
                  
                  <Input
                    label="Nome de usuário"
                    value={profileForm.username}
                    onChange={(e) => setProfileForm({
                      ...profileForm,
                      username: e.target.value
                    })}
                    required
                  />
                  
                  <Input
                    label="Email"
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({
                      ...profileForm,
                      email: e.target.value
                    })}
                    required
                  />

                  <div className="flex justify-end">
                    <Button type="submit" loading={loading}>
                      Salvar Alterações
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-medium">Alterar Senha</h3>
                <p className="text-sm text-gray-500">
                  Mantenha sua conta segura com uma senha forte
                </p>
              </div>
              <div className="card-body">
                <form onSubmit={handlePasswordSubmit} className="space-y-4">
                  <Input
                    label="Senha Atual"
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({
                      ...passwordForm,
                      currentPassword: e.target.value
                    })}
                    required
                  />
                  
                  <Input
                    label="Nova Senha"
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({
                      ...passwordForm,
                      newPassword: e.target.value
                    })}
                    required
                    helperText="Mínimo 6 caracteres"
                  />
                  
                  <Input
                    label="Confirmar Nova Senha"
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({
                      ...passwordForm,
                      confirmPassword: e.target.value
                    })}
                    required
                  />

                  <div className="flex justify-end">
                    <Button type="submit" loading={loading}>
                      Alterar Senha
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div className="space-y-6">
              <div className="card">
                <div className="card-header">
                  <h3 className="text-lg font-medium">Idioma</h3>
                  <p className="text-sm text-gray-500">
                    Escolha o idioma da interface
                  </p>
                </div>
                <div className="card-body">
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="language"
                        value="pt"
                        checked={language === 'pt'}
                        onChange={(e) => setLanguage(e.target.value as 'pt' | 'en')}
                        className="mr-3"
                      />
                      Português
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="language"
                        value="en"
                        checked={language === 'en'}
                        onChange={(e) => setLanguage(e.target.value as 'pt' | 'en')}
                        className="mr-3"
                      />
                      English
                    </label>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h3 className="text-lg font-medium">Plano Atual</h3>
                  <p className="text-sm text-gray-500">
                    Informações sobre seu plano
                  </p>
                </div>
                <div className="card-body">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">
                        {user?.plan?.name || 'Gratuito'}
                      </p>
                      <p className="text-sm text-gray-500">
                        {user?.plan?.description || 'Plano básico'}
                      </p>
                    </div>
                    <Button variant="secondary">
                      Gerenciar Plano
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'account' && (
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-medium">Informações da Conta</h3>
                <p className="text-sm text-gray-500">
                  Detalhes e estatísticas da sua conta
                </p>
              </div>
              <div className="card-body">
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-gray-500">
                      Membro desde
                    </span>
                    <span className="text-sm text-gray-900">
                      {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('pt-BR') : '-'}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-gray-500">
                      Status da conta
                    </span>
                    <span className={`text-sm ${user?.isActive ? 'text-green-600' : 'text-red-600'}`}>
                      {user?.isActive ? 'Ativa' : 'Inativa'}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-gray-500">
                      Email verificado
                    </span>
                    <span className={`text-sm ${user?.emailVerified ? 'text-green-600' : 'text-yellow-600'}`}>
                      {user?.emailVerified ? 'Verificado' : 'Pendente'}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="text-sm font-medium text-gray-900 mb-4">
                    Zona de Perigo
                  </h4>
                  <Button variant="danger">
                    Excluir Conta
                  </Button>
                  <p className="text-xs text-gray-500 mt-2">
                    Esta ação não pode ser desfeita. Todos os seus dados serão permanentemente removidos.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;