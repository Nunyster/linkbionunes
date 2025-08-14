const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Domain = sequelize.define('Domain', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    domain: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    status: {
      type: DataTypes.ENUM('pending', 'active', 'expired', 'cancelled'),
      defaultValue: 'pending'
    },
    registrar: {
      type: DataTypes.STRING,
      allowNull: true // namecheap, godaddy, etc
    },
    registrationDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    expirationDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    autoRenew: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    dnsConfigured: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    sslEnabled: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
    currency: {
      type: DataTypes.STRING,
      defaultValue: 'USD'
    },
    purchaseOrderId: {
      type: DataTypes.STRING,
      allowNull: true
    }
  }, {
    tableName: 'domains',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['domain']
      },
      {
        fields: ['userId']
      }
    ]
  });

  return Domain;
};