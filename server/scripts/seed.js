const { sequelize, User, Plan } = require('../models');
const bcrypt = require('bcryptjs');

async function seedDatabase() {
  try {
    console.log('Iniciando seed do banco de dados...');

    // Sincronizar modelos
    await sequelize.sync({ force: false });

    // Criar planos padrão
    const plans = [
      {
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
          prioritySupport: false
        },
        isActive: true,
        isDefault: true,
        position: 0
      },
      {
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
          prioritySupport: false
        },
        isActive: true,
        isDefault: false,
        position: 1
      },
      {
        name: 'Business',
        description: 'Para empresas e profissionais',
        price: 19.99,
        currency: 'USD',
        billingCycle: 'monthly',
        features: {
          maxPages: -1, // ilimitado
          maxLinksPerPage: -1, // ilimitado
          customDomain: true,
          analytics: true,
          customCss: true,
          removeWatermark: true,
          prioritySupport: true
        },
        isActive: true,
        isDefault: false,
        position: 2
      }
    ];

    for (const planData of plans) {
      const existingPlan = await Plan.findOne({ where: { name: planData.name } });
      if (!existingPlan) {
        await Plan.create(planData);
        console.log(`Plano "${planData.name}" criado`);
      }
    }

    // Criar usuário administrador padrão
    const adminEmail = 'admin@linkbio.com';
    const existingAdmin = await User.findOne({ where: { email: adminEmail } });
    
    if (!existingAdmin) {
      const defaultPlan = await Plan.findOne({ where: { isDefault: true } });
      const hashedPassword = await bcrypt.hash('admin123', 12);
      
      await User.create({
        username: 'admin',
        email: adminEmail,
        password: hashedPassword,
        firstName: 'Admin',
        lastName: 'System',
        isActive: true,
        isAdmin: true,
        emailVerified: true,
        planId: defaultPlan?.id
      });
      
      console.log('Usuário administrador criado:');
      console.log('Email: admin@linkbio.com');
      console.log('Senha: admin123');
    }

    // Criar usuário de teste
    const testEmail = 'test@linkbio.com';
    const existingTest = await User.findOne({ where: { email: testEmail } });
    
    if (!existingTest) {
      const defaultPlan = await Plan.findOne({ where: { isDefault: true } });
      const hashedPassword = await bcrypt.hash('test123', 12);
      
      await User.create({
        username: 'testuser',
        email: testEmail,
        password: hashedPassword,
        firstName: 'Test',
        lastName: 'User',
        isActive: true,
        isAdmin: false,
        emailVerified: true,
        planId: defaultPlan?.id
      });
      
      console.log('Usuário de teste criado:');
      console.log('Email: test@linkbio.com');
      console.log('Senha: test123');
    }

    console.log('Seed do banco de dados concluído!');
  } catch (error) {
    console.error('Erro no seed:', error);
  } finally {
    await sequelize.close();
  }
}

// Executar seed se chamado diretamente
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;