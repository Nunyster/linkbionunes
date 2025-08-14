const express = require('express');
const { Analytics, Page, Link, User } = require('../models');
const { authenticateToken } = require('../middleware/auth');
const { Op } = require('sequelize');

const router = express.Router();

// Registrar visualização de página
router.post('/page-view', async (req, res) => {
  try {
    const { pageId, userAgent, referer } = req.body;
    const ipAddress = req.ip || req.connection.remoteAddress;

    // Verificar se página existe e está ativa
    const page = await Page.findOne({
      where: { 
        id: pageId,
        isActive: true,
        isPublic: true 
      }
    });

    if (!page) {
      return res.status(404).json({ message: 'Página não encontrada' });
    }

    // Incrementar contador de visualizações
    await page.increment('viewCount');

    // Registrar analytics
    await Analytics.create({
      pageId,
      type: 'page_view',
      ipAddress,
      userAgent,
      referer,
      // Aqui você pode adicionar lógica para detectar país, cidade, dispositivo, etc.
    });

    res.json({ message: 'Visualização registrada' });
  } catch (error) {
    console.error('Erro ao registrar visualização:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Registrar clique em link
router.post('/link-click', async (req, res) => {
  try {
    const { linkId, userAgent, referer } = req.body;
    const ipAddress = req.ip || req.connection.remoteAddress;

    // Verificar se link existe e está ativo
    const link = await Link.findOne({
      where: { 
        id: linkId,
        isActive: true 
      },
      include: [{
        model: Page,
        as: 'page',
        where: {
          isActive: true,
          isPublic: true
        }
      }]
    });

    if (!link) {
      return res.status(404).json({ message: 'Link não encontrado' });
    }

    // Incrementar contador de cliques
    await link.increment('clickCount');

    // Registrar analytics
    await Analytics.create({
      pageId: link.pageId,
      linkId,
      type: 'link_click',
      ipAddress,
      userAgent,
      referer,
    });

    res.json({ message: 'Clique registrado' });
  } catch (error) {
    console.error('Erro ao registrar clique:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Buscar analytics de uma página
router.get('/page/:pageId', authenticateToken, async (req, res) => {
  try {
    const { pageId } = req.params;
    const { period = '30d' } = req.query;

    // Verificar se página pertence ao usuário
    const page = await Page.findOne({
      where: { 
        id: pageId,
        userId: req.user.id 
      }
    });

    if (!page) {
      return res.status(404).json({ message: 'Página não encontrada' });
    }

    // Calcular data de início baseada no período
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

    // Buscar analytics
    const analytics = await Analytics.findAll({
      where: {
        pageId,
        timestamp: {
          [Op.gte]: startDate
        }
      },
      include: [{
        model: Link,
        as: 'link',
        required: false
      }],
      order: [['timestamp', 'DESC']]
    });

    // Processar dados
    const totalViews = analytics.filter(a => a.type === 'page_view').length;
    const totalClicks = analytics.filter(a => a.type === 'link_click').length;
    
    // Visitantes únicos (baseado em IP)
    const uniqueIPs = new Set(analytics.map(a => a.ipAddress));
    const uniqueVisitors = uniqueIPs.size;

    // Top links
    const linkClicks = analytics.filter(a => a.type === 'link_click' && a.link);
    const linkStats = {};
    
    linkClicks.forEach(click => {
      const linkId = click.linkId;
      if (!linkStats[linkId]) {
        linkStats[linkId] = {
          id: linkId,
          title: click.link.title,
          clicks: 0
        };
      }
      linkStats[linkId].clicks++;
    });

    const topLinks = Object.values(linkStats)
      .sort((a, b) => b.clicks - a.clicks)
      .slice(0, 10);

    // Views por data
    const viewsByDate = {};
    analytics.forEach(item => {
      const date = item.timestamp.toISOString().split('T')[0];
      if (!viewsByDate[date]) {
        viewsByDate[date] = { date, views: 0, clicks: 0 };
      }
      
      if (item.type === 'page_view') {
        viewsByDate[date].views++;
      } else if (item.type === 'link_click') {
        viewsByDate[date].clicks++;
      }
    });

    const viewsArray = Object.values(viewsByDate).sort((a, b) => a.date.localeCompare(b.date));

    res.json({
      totalViews,
      totalClicks,
      uniqueVisitors,
      topLinks,
      viewsByDate: viewsArray,
      deviceStats: [], // Implementar detecção de dispositivo
      countryStats: [], // Implementar detecção de país
    });
  } catch (error) {
    console.error('Erro ao buscar analytics:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Analytics gerais do usuário
router.get('/overview', authenticateToken, async (req, res) => {
  try {
    const { period = '30d' } = req.query;

    // Buscar páginas do usuário
    const userPages = await Page.findAll({
      where: { userId: req.user.id },
      attributes: ['id']
    });

    const pageIds = userPages.map(p => p.id);

    if (pageIds.length === 0) {
      return res.json({
        totalViews: 0,
        totalClicks: 0,
        uniqueVisitors: 0,
        topPages: [],
        viewsByDate: []
      });
    }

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

    // Buscar analytics
    const analytics = await Analytics.findAll({
      where: {
        pageId: { [Op.in]: pageIds },
        timestamp: { [Op.gte]: startDate }
      },
      include: [{
        model: Page,
        as: 'page',
        attributes: ['id', 'name', 'slug']
      }]
    });

    // Processar dados
    const totalViews = analytics.filter(a => a.type === 'page_view').length;
    const totalClicks = analytics.filter(a => a.type === 'link_click').length;
    
    const uniqueIPs = new Set(analytics.map(a => a.ipAddress));
    const uniqueVisitors = uniqueIPs.size;

    // Top páginas
    const pageStats = {};
    analytics.forEach(item => {
      const pageId = item.pageId;
      if (!pageStats[pageId]) {
        pageStats[pageId] = {
          id: pageId,
          name: item.page.name,
          slug: item.page.slug,
          views: 0,
          clicks: 0
        };
      }
      
      if (item.type === 'page_view') {
        pageStats[pageId].views++;
      } else if (item.type === 'link_click') {
        pageStats[pageId].clicks++;
      }
    });

    const topPages = Object.values(pageStats)
      .sort((a, b) => b.views - a.views)
      .slice(0, 10);

    res.json({
      totalViews,
      totalClicks,
      uniqueVisitors,
      topPages,
      viewsByDate: [] // Implementar se necessário
    });
  } catch (error) {
    console.error('Erro ao buscar analytics gerais:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

module.exports = router;