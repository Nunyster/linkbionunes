const express = require('express');
const bcrypt = require('bcryptjs');
const { User, Plan } = require('../models');
const { authenticateToken } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');
const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs').promises;

const router = express.Router();

// Configuração do multer para upload de avatar
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Apenas imagens são permitidas'), false);
    }
  },
});

// Buscar perfil do usuário atual
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      include: [{ model: Plan, as: 'plan' }],
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    res.json(user);
  } catch (error) {
    console.error('Erro ao buscar perfil:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Atualizar perfil do usuário
router.put('/profile', authenticateToken, async (req, res) => {
  try {
    const allowedFields = [
      'firstName', 'lastName', 'username', 'email', 'language'
    ];

    const updateData = {};
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    // Verificar se username/email já existem
    if (updateData.username || updateData.email) {
      const whereClause = {
        id: { [require('sequelize').Op.ne]: req.user.id }
      };

      if (updateData.username) {
        whereClause.username = updateData.username;
      }
      if (updateData.email) {
        whereClause.email = updateData.email;
      }

      const existingUser = await User.findOne({ where: whereClause });
      if (existingUser) {
        return res.status(400).json({
          message: existingUser.username === updateData.username 
            ? 'Nome de usuário já está em uso'
            : 'Email já está em uso'
        });
      }
    }

    await req.user.update(updateData);
    
    const updatedUser = await User.findByPk(req.user.id, {
      include: [{ model: Plan, as: 'plan' }],
      attributes: { exclude: ['password'] }
    });

    res.json(updatedUser);
  } catch (error) {
    console.error('Erro ao atualizar perfil:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Upload de avatar
router.post('/avatar', authenticateToken, upload.single('avatar'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Nenhum arquivo enviado' });
    }

    // Criar diretório se não existir
    const uploadDir = path.join(__dirname, '../uploads/avatars');
    await fs.mkdir(uploadDir, { recursive: true });

    // Processar imagem
    const filename = `avatar-${req.user.id}-${Date.now()}.jpg`;
    const filepath = path.join(uploadDir, filename);

    await sharp(req.file.buffer)
      .resize(200, 200)
      .jpeg({ quality: 90 })
      .toFile(filepath);

    // Remover avatar anterior se existir
    if (req.user.avatar) {
      const oldPath = path.join(__dirname, '../uploads', req.user.avatar.replace('/uploads/', ''));
      try {
        await fs.unlink(oldPath);
      } catch (error) {
        // Ignorar erro se arquivo não existir
      }
    }

    // Atualizar usuário
    const avatarUrl = `/uploads/avatars/${filename}`;
    await req.user.update({ avatar: avatarUrl });

    res.json({ url: avatarUrl });
  } catch (error) {
    console.error('Erro no upload de avatar:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Alterar senha
router.put('/password', authenticateToken, [
  body('currentPassword').notEmpty(),
  body('newPassword').isLength({ min: 6 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { currentPassword, newPassword } = req.body;

    // Verificar senha atual
    const isValidPassword = await bcrypt.compare(currentPassword, req.user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Senha atual incorreta' });
    }

    // Hash da nova senha
    const hashedPassword = await bcrypt.hash(newPassword, 12);
    await req.user.update({ password: hashedPassword });

    res.json({ message: 'Senha alterada com sucesso' });
  } catch (error) {
    console.error('Erro ao alterar senha:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Deletar conta
router.delete('/account', authenticateToken, async (req, res) => {
  try {
    // Remover avatar se existir
    if (req.user.avatar) {
      const avatarPath = path.join(__dirname, '../uploads', req.user.avatar.replace('/uploads/', ''));
      try {
        await fs.unlink(avatarPath);
      } catch (error) {
        // Ignorar erro se arquivo não existir
      }
    }

    // Deletar usuário (cascade deletará páginas, links, etc.)
    await req.user.destroy();

    res.json({ message: 'Conta deletada com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar conta:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

module.exports = router;