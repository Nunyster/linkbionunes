const express = require('express');
const { Page, Link, User, Analytics } = require('../models');
const { authenticateToken } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');
const { Op } = require('sequelize');

const router = express.Router();

// Validações
const validatePage = [
  body('name').notEmpty().isLength({ max: 100 }),
  body('title').notEmpty().isLength({ max: 200 }),
  body('slug').matches(/^[a-z0-9-]+$/).isLength({ min: 1, max: 100 })
];

// Listar páginas do usuário
router.get('/', authenticateToken, async (req, res) => {
  try {
    const pages = await Page.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: Link,
          as: 'links',
          where: { isActive: true },
          required: false,
          order: [['position', 'ASC']]
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json(pages);
  } catch (error) {
    console.error('Erro ao buscar páginas:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Buscar página específica
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const page = await Page.findOne({
      where: { 
        id: req.params.id,
        userId: req.user.id 
      },
      include: [
        {
          model: Link,
          as: 'links',
          order: [['position', 'ASC']]
        }
      ]
    });

    if (!page) {
      return res.status(404).json({ message: 'Página não encontrada' });
    }

    res.json(page);
  } catch (error) {
    console.error('Erro ao buscar página:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Criar nova página
router.post('/', authenticateToken, validatePage, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, title, slug, description, backgroundColor, textColor, buttonStyle } = req.body;

    // Verificar se slug já existe para este usuário
    const existingPage = await Page.findOne({
      where: {
        userId: req.user.id,
        slug
      }
    });

    if (existingPage) {
      return res.status(400).json({ message: 'Já existe uma página com este slug' });
    }

    const page = await Page.create({
      userId: req.user.id,
      name,
      title,
      slug,
      description,
      backgroundColor,
      textColor,
      buttonStyle
    });

    res.status(201).json(page);
  } catch (error) {
    console.error('Erro ao criar página:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Atualizar página
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const page = await Page.findOne({
      where: { 
        id: req.params.id,
        userId: req.user.id 
      }
    });

    if (!page) {
      return res.status(404).json({ message: 'Página não encontrada' });
    }

    const allowedFields = [
      'name', 'title', 'slug', 'description', 'avatar', 'backgroundImage',
      'backgroundColor', 'textColor', 'buttonStyle', 'customCss', 'isActive',
      'isPublic', 'seoTitle', 'seoDescription', 'seoKeywords', 'socialLinks'
    ];

    const updateData = {};
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    // Verificar slug único se estiver sendo alterado
    if (updateData.slug && updateData.slug !== page.slug) {
      const existingPage = await Page.findOne({
        where: {
          userId: req.user.id,
          slug: updateData.slug,
          id: { [Op.ne]: page.id }
        }
      });

      if (existingPage) {
        return res.status(400).json({ message: 'Já existe uma página com este slug' });
      }
    }

    await page.update(updateData);
    res.json(page);
  } catch (error) {
    console.error('Erro ao atualizar página:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Deletar página
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const page = await Page.findOne({
      where: { 
        id: req.params.id,
        userId: req.user.id 
      }
    });

    if (!page) {
      return res.status(404).json({ message: 'Página não encontrada' });
    }

    await page.destroy();
    res.json({ message: 'Página deletada com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar página:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Duplicar página
router.post('/:id/duplicate', authenticateToken, async (req, res) => {
  try {
    const originalPage = await Page.findOne({
      where: { 
        id: req.params.id,
        userId: req.user.id 
      },
      include: [{ model: Link, as: 'links' }]
    });

    if (!originalPage) {
      return res.status(404).json({ message: 'Página não encontrada' });
    }

    // Criar nova página
    const newPageData = { ...originalPage.toJSON() };
    delete newPageData.id;
    delete newPageData.createdAt;
    delete newPageData.updatedAt;
    delete newPageData.links;
    
    newPageData.name = `${originalPage.name} (Cópia)`;
    newPageData.slug = `${originalPage.slug}-copy-${Date.now()}`;

    const newPage = await Page.create(newPageData);

    // Duplicar links
    if (originalPage.links && originalPage.links.length > 0) {
      const linksData = originalPage.links.map(link => {
        const linkData = { ...link.toJSON() };
        delete linkData.id;
        delete linkData.createdAt;
        delete linkData.updatedAt;
        linkData.pageId = newPage.id;
        linkData.clickCount = 0;
        return linkData;
      });

      await Link.bulkCreate(linksData);
    }

    res.status(201).json(newPage);
  } catch (error) {
    console.error('Erro ao duplicar página:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

module.exports = router;