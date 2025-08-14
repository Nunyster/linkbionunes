const express = require('express');
const { Page, Link, User } = require('../models');
const { Op } = require('sequelize');

const router = express.Router();

// Buscar página pública por username
router.get('/:username', async (req, res) => {
  try {
    const { username } = req.params;

    // Buscar usuário
    const user = await User.findOne({
      where: { 
        username,
        isActive: true 
      }
    });

    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    // Buscar primeira página pública do usuário
    const page = await Page.findOne({
      where: {
        userId: user.id,
        isActive: true,
        isPublic: true
      },
      include: [{
        model: Link,
        as: 'links',
        where: {
          isActive: true,
          [Op.or]: [
            { scheduledStart: null },
            { scheduledStart: { [Op.lte]: new Date() } }
          ],
          [Op.or]: [
            { scheduledEnd: null },
            { scheduledEnd: { [Op.gte]: new Date() } }
          ]
        },
        required: false,
        order: [['position', 'ASC']]
      }],
      order: [['createdAt', 'ASC']]
    });

    if (!page) {
      return res.status(404).json({ message: 'Página não encontrada' });
    }

    // Remover dados sensíveis
    const publicPage = {
      id: page.id,
      name: page.name,
      title: page.title,
      description: page.description,
      avatar: page.avatar,
      backgroundImage: page.backgroundImage,
      backgroundColor: page.backgroundColor,
      textColor: page.textColor,
      buttonStyle: page.buttonStyle,
      customCss: page.customCss,
      seoTitle: page.seoTitle,
      seoDescription: page.seoDescription,
      seoKeywords: page.seoKeywords,
      socialLinks: page.socialLinks,
      links: page.links?.map(link => ({
        id: link.id,
        title: link.title,
        url: link.url,
        description: link.description,
        icon: link.icon,
        thumbnail: link.thumbnail,
        type: link.type,
        modalContent: link.modalContent,
        internalContent: link.internalContent,
        position: link.position,
        style: link.style,
        targetBlank: link.targetBlank
      })) || [],
      user: {
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName
      }
    };

    res.json(publicPage);
  } catch (error) {
    console.error('Erro ao buscar página pública:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Buscar página específica por username e slug
router.get('/:username/:slug', async (req, res) => {
  try {
    const { username, slug } = req.params;

    // Buscar usuário
    const user = await User.findOne({
      where: { 
        username,
        isActive: true 
      }
    });

    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    // Buscar página específica
    const page = await Page.findOne({
      where: {
        userId: user.id,
        slug,
        isActive: true,
        isPublic: true
      },
      include: [{
        model: Link,
        as: 'links',
        where: {
          isActive: true,
          [Op.or]: [
            { scheduledStart: null },
            { scheduledStart: { [Op.lte]: new Date() } }
          ],
          [Op.or]: [
            { scheduledEnd: null },
            { scheduledEnd: { [Op.gte]: new Date() } }
          ]
        },
        required: false,
        order: [['position', 'ASC']]
      }]
    });

    if (!page) {
      return res.status(404).json({ message: 'Página não encontrada' });
    }

    // Remover dados sensíveis
    const publicPage = {
      id: page.id,
      name: page.name,
      title: page.title,
      description: page.description,
      avatar: page.avatar,
      backgroundImage: page.backgroundImage,
      backgroundColor: page.backgroundColor,
      textColor: page.textColor,
      buttonStyle: page.buttonStyle,
      customCss: page.customCss,
      seoTitle: page.seoTitle,
      seoDescription: page.seoDescription,
      seoKeywords: page.seoKeywords,
      socialLinks: page.socialLinks,
      links: page.links?.map(link => ({
        id: link.id,
        title: link.title,
        url: link.url,
        description: link.description,
        icon: link.icon,
        thumbnail: link.thumbnail,
        type: link.type,
        modalContent: link.modalContent,
        internalContent: link.internalContent,
        position: link.position,
        style: link.style,
        targetBlank: link.targetBlank
      })) || [],
      user: {
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName
      }
    };

    res.json(publicPage);
  } catch (error) {
    console.error('Erro ao buscar página pública:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Listar páginas públicas de um usuário
router.get('/:username/pages', async (req, res) => {
  try {
    const { username } = req.params;

    // Buscar usuário
    const user = await User.findOne({
      where: { 
        username,
        isActive: true 
      }
    });

    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    // Buscar páginas públicas
    const pages = await Page.findAll({
      where: {
        userId: user.id,
        isActive: true,
        isPublic: true
      },
      attributes: ['id', 'name', 'slug', 'title', 'description', 'avatar'],
      order: [['createdAt', 'ASC']]
    });

    res.json({
      user: {
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName
      },
      pages
    });
  } catch (error) {
    console.error('Erro ao buscar páginas públicas:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

module.exports = router;