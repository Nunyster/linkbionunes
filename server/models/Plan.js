const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Plan = sequelize.define('Plan', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0
    },
    currency: {
      type: DataTypes.STRING,
      defaultValue: 'USD'
    },
    billingCycle: {
      type: DataTypes.ENUM('monthly', 'yearly', 'lifetime'),
      defaultValue: 'monthly'
    },
    features: {
      type: DataTypes.JSON,
      defaultValue: {
        maxPages: 1,
        maxLinksPerPage: 10,
        customDomain: false,
        analytics: false,
        customCss: false,
        removeWatermark: false,
        prioritySupport: false
      }
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    isDefault: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    position: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    }
  }, {
    tableName: 'plans',
    timestamps: true,
    indexes: [
      {
        fields: ['isActive', 'position']
      }
    ]
  });

  return Plan;
};