const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs').promises;
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Configuração do multer para upload em memória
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

    const avatarUrl = `/uploads/avatars/${filename}`;
    res.json({ url: avatarUrl, filename });
  } catch (error) {
    console.error('Erro no upload de avatar:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Upload de thumbnail para links
router.post('/thumbnail', authenticateToken, upload.single('thumbnail'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Nenhum arquivo enviado' });
    }

    const uploadDir = path.join(__dirname, '../uploads/thumbnails');
    await fs.mkdir(uploadDir, { recursive: true });

    const filename = `thumb-${req.user.id}-${Date.now()}.jpg`;
    const filepath = path.join(uploadDir, filename);

    await sharp(req.file.buffer)
      .resize(64, 64)
      .jpeg({ quality: 85 })
      .toFile(filepath);

    const thumbnailUrl = `/uploads/thumbnails/${filename}`;
    res.json({ url: thumbnailUrl, filename });
  } catch (error) {
    console.error('Erro no upload de thumbnail:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Upload de background para páginas
router.post('/background', authenticateToken, upload.single('background'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Nenhum arquivo enviado' });
    }

    const uploadDir = path.join(__dirname, '../uploads/backgrounds');
    await fs.mkdir(uploadDir, { recursive: true });

    const filename = `bg-${req.user.id}-${Date.now()}.jpg`;
    const filepath = path.join(uploadDir, filename);

    await sharp(req.file.buffer)
      .resize(1920, 1080, { 
        fit: 'cover',
        position: 'center'
      })
      .jpeg({ quality: 80 })
      .toFile(filepath);

    const backgroundUrl = `/uploads/backgrounds/${filename}`;
    res.json({ url: backgroundUrl, filename });
  } catch (error) {
    console.error('Erro no upload de background:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Upload genérico para modais
router.post('/media', authenticateToken, upload.single('media'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Nenhum arquivo enviado' });
    }

    const uploadDir = path.join(__dirname, '../uploads/media');
    await fs.mkdir(uploadDir, { recursive: true });

    const ext = path.extname(req.file.originalname);
    const filename = `media-${req.user.id}-${Date.now()}${ext}`;
    const filepath = path.join(uploadDir, filename);

    if (req.file.mimetype.startsWith('image/')) {
      // Processar imagem
      await sharp(req.file.buffer)
        .resize(1200, 1200, { 
          fit: 'inside',
          withoutEnlargement: true
        })
        .jpeg({ quality: 85 })
        .toFile(filepath.replace(ext, '.jpg'));
      
      const mediaUrl = `/uploads/media/${filename.replace(ext, '.jpg')}`;
      res.json({ url: mediaUrl, type: 'image' });
    } else {
      // Para vídeos e outros arquivos, salvar diretamente
      await fs.writeFile(filepath, req.file.buffer);
      const mediaUrl = `/uploads/media/${filename}`;
      res.json({ url: mediaUrl, type: 'file' });
    }
  } catch (error) {
    console.error('Erro no upload de mídia:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

module.exports = router;