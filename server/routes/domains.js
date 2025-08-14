const express = require('express');
const { Domain, User } = require('../models');
const { authenticateToken } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');

const router = express.Router();

// Listar domínios do usuário
router.get('/', authenticateToken, async (req, res) => {
  try {
    const domains = await Domain.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']]
    });

    res.json(domains);
  } catch (error) {
    console.error('Erro ao buscar domínios:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Buscar domínio específico
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const domain = await Domain.findOne({
      where: { 
        id: req.params.id,
        userId: req.user.id 
      }
    });

    if (!domain) {
      return res.status(404).json({ message: 'Domínio não encontrado' });
    }

    res.json(domain);
  } catch (error) {
    console.error('Erro ao buscar domínio:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Adicionar domínio personalizado
router.post('/', authenticateToken, [
  body('domain').matches(/^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/)
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { domain } = req.body;

    // Verificar se domínio já existe
    const existingDomain = await Domain.findOne({
      where: { domain }
    });

    if (existingDomain) {
      return res.status(400).json({ message: 'Domínio já está em uso' });
    }

    const newDomain = await Domain.create({
      userId: req.user.id,
      domain,
      status: 'pending'
    });

    res.status(201).json(newDomain);
  } catch (error) {
    console.error('Erro ao adicionar domínio:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Atualizar domínio
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const domain = await Domain.findOne({
      where: { 
        id: req.params.id,
        userId: req.user.id 
      }
    });

    if (!domain) {
      return res.status(404).json({ message: 'Domínio não encontrado' });
    }

    const allowedFields = ['autoRenew', 'dnsConfigured', 'sslEnabled'];
    const updateData = {};
    
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    await domain.update(updateData);
    res.json(domain);
  } catch (error) {
    console.error('Erro ao atualizar domínio:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Deletar domínio
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const domain = await Domain.findOne({
      where: { 
        id: req.params.id,
        userId: req.user.id 
      }
    });

    if (!domain) {
      return res.status(404).json({ message: 'Domínio não encontrado' });
    }

    await domain.destroy();
    res.json({ message: 'Domínio removido com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar domínio:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Verificar disponibilidade de domínio
router.post('/check-availability', authenticateToken, [
  body('domain').matches(/^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/)
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { domain } = req.body;

    // Verificar se domínio já existe no sistema
    const existingDomain = await Domain.findOne({
      where: { domain }
    });

    if (existingDomain) {
      return res.json({ 
        available: false, 
        message: 'Domínio já está em uso no sistema' 
      });
    }

    // Aqui você integraria com API de registro de domínios
    // Por exemplo, Namecheap, GoDaddy, etc.
    
    // Simulação de verificação
    const isAvailable = Math.random() > 0.5; // Simulação
    const price = isAvailable ? 12.99 : null;

    res.json({
      available: isAvailable,
      price,
      currency: 'USD',
      message: isAvailable ? 'Domínio disponível' : 'Domínio não disponível'
    });
  } catch (error) {
    console.error('Erro ao verificar disponibilidade:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Comprar domínio
router.post('/purchase', authenticateToken, [
  body('domain').matches(/^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/),
  body('years').isInt({ min: 1, max: 10 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { domain, years = 1 } = req.body;

    // Verificar se domínio já existe
    const existingDomain = await Domain.findOne({
      where: { domain }
    });

    if (existingDomain) {
      return res.status(400).json({ message: 'Domínio já está em uso' });
    }

    // Aqui você integraria com API de registro de domínios
    // Exemplo de integração com Namecheap:
    /*
    const namecheapResponse = await axios.post('https://api.namecheap.com/xml.response', {
      ApiUser: process.env.NAMECHEAP_API_USER,
      ApiKey: process.env.NAMECHEAP_API_KEY,
      UserName: process.env.NAMECHEAP_USERNAME,
      Command: 'namecheap.domains.create',
      ClientIp: req.ip,
      DomainName: domain,
      Years: years
    });
    */

    // Simulação de compra
    const purchaseOrderId = `ORDER_${Date.now()}`;
    const price = 12.99 * years;
    
    const newDomain = await Domain.create({
      userId: req.user.id,
      domain,
      status: 'active',
      registrar: 'namecheap',
      registrationDate: new Date(),
      expirationDate: new Date(Date.now() + years * 365 * 24 * 60 * 60 * 1000),
      price,
      currency: 'USD',
      purchaseOrderId
    });

    res.status(201).json({
      message: 'Domínio comprado com sucesso',
      domain: newDomain,
      orderId: purchaseOrderId
    });
  } catch (error) {
    console.error('Erro ao comprar domínio:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Obter instruções de DNS
router.get('/:id/dns-instructions', authenticateToken, async (req, res) => {
  try {
    const domain = await Domain.findOne({
      where: { 
        id: req.params.id,
        userId: req.user.id 
      }
    });

    if (!domain) {
      return res.status(404).json({ message: 'Domínio não encontrado' });
    }

    const instructions = {
      domain: domain.domain,
      records: [
        {
          type: 'A',
          name: '@',
          value: '192.168.1.100', // IP do seu servidor
          ttl: 3600
        },
        {
          type: 'CNAME',
          name: 'www',
          value: domain.domain,
          ttl: 3600
        }
      ],
      instructions: {
        pt: [
          '1. Acesse o painel de controle do seu registrador de domínios',
          '2. Navegue até a seção de DNS ou Nameservers',
          '3. Adicione os registros DNS listados acima',
          '4. Aguarde até 48 horas para propagação completa',
          '5. Clique em "Verificar DNS" para confirmar a configuração'
        ],
        en: [
          '1. Access your domain registrar control panel',
          '2. Navigate to DNS or Nameservers section',
          '3. Add the DNS records listed above',
          '4. Wait up to 48 hours for full propagation',
          '5. Click "Verify DNS" to confirm configuration'
        ]
      }
    };

    res.json(instructions);
  } catch (error) {
    console.error('Erro ao buscar instruções DNS:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Verificar configuração DNS
router.post('/:id/verify-dns', authenticateToken, async (req, res) => {
  try {
    const domain = await Domain.findOne({
      where: { 
        id: req.params.id,
        userId: req.user.id 
      }
    });

    if (!domain) {
      return res.status(404).json({ message: 'Domínio não encontrado' });
    }

    // Aqui você implementaria a verificação real do DNS
    // Usando bibliotecas como 'dns' do Node.js
    
    // Simulação de verificação
    const isConfigured = Math.random() > 0.3;
    
    if (isConfigured) {
      await domain.update({ dnsConfigured: true });
    }

    res.json({
      configured: isConfigured,
      message: isConfigured 
        ? 'DNS configurado corretamente' 
        : 'DNS ainda não está configurado. Aguarde a propagação.'
    });
  } catch (error) {
    console.error('Erro ao verificar DNS:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

module.exports = router;