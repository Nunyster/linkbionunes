const express = require('express');
const { User, Page, Link, Analytics, Domain, Plan } = require('../models');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const { Op } = require('sequelize');

const router = express.Router();

// Aplicar middleware de autenticação e admin em todas as rotas
router.use(authenticateToken);
router.use(requireAdmin);

// Dashboard administrativo
router.get('/dashboard', async (req, res) => {
  try {
    // Estatísticas gerais
    const totalUsers = await User.count();
    const activeUsers = await User.count({ where: { isActive: true } });
    const totalPages = await Page.count();
    const totalLinks = await Link.count();
    
    // Usuários criados hoje
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const newUsersToday = await User.count({
      where: {
        createdAt: { [Op.gte]: today }
      }
    });

    // Usuários criados nos últimos 30 dias
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const newUsersLast30Days = await User.count({
      where: {
        createdAt: { [Op.gte]: thirtyDaysAgo }
      }
    });

    // Analytics dos últimos 30 dias
    const analyticsLast30Days = await Analytics.count({
      where: {
        timestamp: { [Op.gte]: thirtyDaysAgo }
      }
    });

    // Domínios ativos
    const activeDomains = await Domain.count({
      where: { status: 'active' }
    });

    // Receita total (simulada)
    const totalRevenue = await Domain.sum('price') || 0;

    res.json({
      totalUsers,
      activeUsers,
      totalPages,
      totalLinks,
      newUsersToday,
      newUsersLast30Days,
      analyticsLast30Days,
      activeDomains,
      totalRevenue
    });
  } catch (error) {
    console.error('Erro no dashboard admin:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Listar usuários
router.get('/users', async (req, res) => {
  try {
    const { page = 1, limit = 20, search, status } = req.query;
    const offset = (page - 1) * limit;

    const whereClause = {};
    
    if (search) {
      whereClause[Op.or] = [
        { firstName: { [Op.iLike]: `%${search}%` } },
        { lastName: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } },
        { username: { [Op.iLike]: `%${search}%` } }
      ];
    }

    if (status) {
      whereClause.isActive = status === 'active';
    }

    const { count, rows: users } = await User.findAndCountAll({
      where: whereClause,
      include: [
        { model: Plan, as: 'plan' },
        { 
          model: Page, 
          as: 'pages',
          attributes: ['id'],
          required: false
        }
      ],
      attributes: { exclude: ['password'] },
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });

    res.json({
      users,
      total: count,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(count / limit)
    });
  } catch (error) {
    console.error('Erro ao listar usuários:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Buscar usuário específico
router.get('/users/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      include: [
        { model: Plan, as: 'plan' },
        { 
          model: Page, 
          as: 'pages',
          include: [{ model: Link, as: 'links' }]
        },
        { model: Domain, as: 'domains' }
      ],
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    res.json(user);
  } catch (error) {
    console.error('Erro ao buscar usuário:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Atualizar usuário
router.put('/users/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    const allowedFields = [
      'firstName', 'lastName', 'email', 'username', 
      'isActive', 'isAdmin', 'planId', 'planExpiresAt'
    ];

    const updateData = {};
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    await user.update(updateData);
    
    const updatedUser = await User.findByPk(user.id, {
      include: [{ model: Plan, as: 'plan' }],
      attributes: { exclude: ['password'] }
    });

    res.json(updatedUser);
  } catch (error) {
    console.error('Erro ao atualizar usuário:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Deletar usuário
router.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    if (user.id === req.user.id) {
      return res.status(400).json({ message: 'Não é possível deletar sua própria conta' });
    }

    await user.destroy();
    res.json({ message: 'Usuário deletado com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar usuário:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Listar planos
router.get('/plans', async (req, res) => {
  try {
    const plans = await Plan.findAll({
      order: [['position', 'ASC'], ['createdAt', 'ASC']]
    });

    res.json(plans);
  } catch (error) {
    console.error('Erro ao listar planos:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Criar plano
router.post('/plans', async (req, res) => {
  try {
    const { name, description, price, currency, billingCycle, features, isActive, isDefault } = req.body;

    // Se este plano for padrão, remover padrão dos outros
    if (isDefault) {
      await Plan.update({ isDefault: false }, { where: {} });
    }

    const plan = await Plan.create({
      name,
      description,
      price,
      currency,
      billingCycle,
      features,
      isActive,
      isDefault
    });

    res.status(201).json(plan);
  } catch (error) {
    console.error('Erro ao criar plano:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Atualizar plano
router.put('/plans/:id', async (req, res) => {
  try {
    const plan = await Plan.findByPk(req.params.id);
    
    if (!plan) {
      return res.status(404).json({ message: 'Plano não encontrado' });
    }

    const { name, description, price, currency, billingCycle, features, isActive, isDefault } = req.body;

    // Se este plano for padrão, remover padrão dos outros
    if (isDefault && !plan.isDefault) {
      await Plan.update({ isDefault: false }, { where: {} });
    }

    await plan.update({
      name,
      description,
      price,
      currency,
      billingCycle,
      features,
      isActive,
      isDefault
    });

    res.json(plan);
  } catch (error) {
    console.error('Erro ao atualizar plano:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Deletar plano
router.delete('/plans/:id', async (req, res) => {
  try {
    const plan = await Plan.findByPk(req.params.id);
    
    if (!plan) {
      return res.status(404).json({ message: 'Plano não encontrado' });
    }

    // Verificar se há usuários usando este plano
    const usersCount = await User.count({ where: { planId: plan.id } });
    
    if (usersCount > 0) {
      return res.status(400).json({ 
        message: `Não é possível deletar o plano. ${usersCount} usuário(s) ainda estão usando este plano.` 
      });
    }

    await plan.destroy();
    res.json({ message: 'Plano deletado com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar plano:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Analytics gerais da plataforma
router.get('/analytics', async (req, res) => {
  try {
    const { period = '30d' } = req.query;

    // Calcular data de início
    const now = new Date();
    let startDate = new Date();
    
    switch (period) {
      case '7d':
        startDate.setDate(now.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(now.getDate() - 30);
        break;
      case '90d':
        startDate.setDate(now.getDate() - 90);
        break;
      case '1y':
        startDate.setFullYear(now.getFullYear() - 1);
        break;
      default:
        startDate.setDate(now.getDate() - 30);
    }

    // Analytics gerais
    const totalViews = await Analytics.count({
      where: {
        type: 'page_view',
        timestamp: { [Op.gte]: startDate }
      }
    });

    const totalClicks = await Analytics.count({
      where: {
        type: 'link_click',
        timestamp: { [Op.gte]: startDate }
      }
    });

    // Usuários por data
    const usersByDate = await User.findAll({
      where: {
        createdAt: { [Op.gte]: startDate }
      },
      attributes: [
        [User.sequelize.fn('DATE', User.sequelize.col('createdAt')), 'date'],
        [User.sequelize.fn('COUNT', User.sequelize.col('id')), 'count']
      ],
      group: [User.sequelize.fn('DATE', User.sequelize.col('createdAt'))],
      order: [[User.sequelize.fn('DATE', User.sequelize.col('createdAt')), 'ASC']]
    });

    // Top páginas
    const topPages = await Page.findAll({
      attributes: [
        'id', 'name', 'slug', 'viewCount',
        [Page.sequelize.col('user.username'), 'username']
      ],
      include: [{
        model: User,
        as: 'user',
        attributes: []
      }],
      order: [['viewCount', 'DESC']],
      limit: 10
    });

    res.json({
      totalViews,
      totalClicks,
      usersByDate,
      topPages
    });
  } catch (error) {
    console.error('Erro ao buscar analytics admin:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

module.exports = router;