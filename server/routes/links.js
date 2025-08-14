const express = require('express');
const { Link, Page, Analytics } = require('../models');
const { authenticateToken } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');
const { Op } = require('sequelize');

const router = express.Router();

// Validações
const validateLink = [
  body('title').notEmpty().withMessage('Título é obrigatório').isLength({ max: 200 }).withMessage('Título deve ter no máximo 200 caracteres'),
  body('pageId').isUUID().withMessage('ID da página deve ser um UUID válido'),
  body('type').isIn(['external', 'internal', 'modal']).withMessage('Tipo deve ser external, internal ou modal')
];

// Listar links de uma página
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { pageId } = req.query;

    if (!pageId) {
      return res.status(400).json({ message: 'pageId é obrigatório' });
    }

    // Verificar se a página pertence ao usuário
    const page = await Page.findOne({
      where: { 
        id: pageId,
        userId: req.user.id 
      }
    });

    if (!page) {
      return res.status(404).json({ message: 'Página não encontrada' });
    }

    const links = await Link.findAll({
      where: { pageId },
      order: [['position', 'ASC'], ['createdAt', 'ASC']]
    });

    res.json(links);
  } catch (error) {
    console.error('Erro ao buscar links:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Buscar link específico
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const link = await Link.findOne({
      where: { id: req.params.id },
      include: [{
        model: Page,
        as: 'page',
        where: { userId: req.user.id }
      }]
    });

    if (!link) {
      return res.status(404).json({ message: 'Link não encontrado' });
    }

    res.json(link);
  } catch (error) {
    console.error('Erro ao buscar link:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Criar novo link
router.post('/', authenticateToken, validateLink, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { pageId, title, url, description, icon, thumbnail, type, modalContent, internalContent, style, scheduledStart, scheduledEnd, targetBlank } = req.body;

    // Verificar se a página pertence ao usuário
    const page = await Page.findOne({
      where: { 
        id: pageId,
        userId: req.user.id 
      }
    });

    if (!page) {
      return res.status(404).json({ message: 'Página não encontrada' });
    }

    // Buscar próxima posição
    const lastLink = await Link.findOne({
      where: { pageId },
      order: [['position', 'DESC']]
    });

    const position = lastLink ? lastLink.position + 1 : 0;

    const link = await Link.create({
      pageId,
      title,
      url,
      description,
      icon,
      thumbnail,
      type,
      modalContent,
      internalContent,
      position,
      style: style || {},
      scheduledStart,
      scheduledEnd,
      targetBlank: targetBlank !== false // default true
    });

    res.status(201).json(link);
  } catch (error) {
    console.error('Erro ao criar link:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Atualizar link
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const link = await Link.findOne({
      where: { id: req.params.id },
      include: [{
        model: Page,
        as: 'page',
        where: { userId: req.user.id }
      }]
    });

    if (!link) {
      return res.status(404).json({ message: 'Link não encontrado' });
    }

    const allowedFields = [
      'title', 'url', 'description', 'icon', 'thumbnail', 'type',
      'modalContent', 'internalContent', 'isActive', 'style',
      'scheduledStart', 'scheduledEnd', 'targetBlank'
    ];

    const updateData = {};
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    await link.update(updateData);
    res.json(link);
  } catch (error) {
    console.error('Erro ao atualizar link:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Deletar link
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const link = await Link.findOne({
      where: { id: req.params.id },
      include: [{
        model: Page,
        as: 'page',
        where: { userId: req.user.id }
      }]
    });

    if (!link) {
      return res.status(404).json({ message: 'Link não encontrado' });
    }

    await link.destroy();
    res.json({ message: 'Link deletado com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar link:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Reordenar links
router.put('/reorder', authenticateToken, async (req, res) => {
  try {
    const { pageId, linkIds } = req.body;

    if (!pageId || !Array.isArray(linkIds)) {
      return res.status(400).json({ message: 'pageId e linkIds são obrigatórios' });
    }

    // Verificar se a página pertence ao usuário
    const page = await Page.findOne({
      where: { 
        id: pageId,
        userId: req.user.id 
      }
    });

    if (!page) {
      return res.status(404).json({ message: 'Página não encontrada' });
    }

    // Atualizar posições
    const updatePromises = linkIds.map((linkId, index) => 
      Link.update(
        { position: index },
        { 
          where: { 
            id: linkId,
            pageId 
          }
        }
      )
    );

    await Promise.all(updatePromises);

    res.json({ message: 'Links reordenados com sucesso' });
  } catch (error) {
    console.error('Erro ao reordenar links:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Duplicar link
router.post('/:id/duplicate', authenticateToken, async (req, res) => {
  try {
    const originalLink = await Link.findOne({
      where: { id: req.params.id },
      include: [{
        model: Page,
        as: 'page',
        where: { userId: req.user.id }
      }]
    });

    if (!originalLink) {
      return res.status(404).json({ message: 'Link não encontrado' });
    }

    // Buscar próxima posição
    const lastLink = await Link.findOne({
      where: { pageId: originalLink.pageId },
      order: [['position', 'DESC']]
    });

    const position = lastLink ? lastLink.position + 1 : 0;

    // Criar novo link
    const newLinkData = { ...originalLink.toJSON() };
    delete newLinkData.id;
    delete newLinkData.createdAt;
    delete newLinkData.updatedAt;
    delete newLinkData.page;
    
    newLinkData.title = `${originalLink.title} (Cópia)`;
    newLinkData.position = position;
    newLinkData.clickCount = 0;

    const newLink = await Link.create(newLinkData);

    res.status(201).json(newLink);
  } catch (error) {
    console.error('Erro ao duplicar link:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

module.exports = router;