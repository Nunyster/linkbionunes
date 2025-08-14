const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Analytics = sequelize.define('Analytics', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    pageId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    linkId: {
      type: DataTypes.UUID,
      allowNull: true // null para views de página
    },
    type: {
      type: DataTypes.ENUM('page_view', 'link_click'),
      allowNull: false
    },
    ipAddress: {
      type: DataTypes.STRING,
      allowNull: true
    },
    userAgent: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    referer: {
      type: DataTypes.STRING,
      allowNull: true
    },
    country: {
      type: DataTypes.STRING,
      allowNull: true
    },
    city: {
      type: DataTypes.STRING,
      allowNull: true
    },
    device: {
      type: DataTypes.STRING,
      allowNull: true // mobile, desktop, tablet
    },
    browser: {
      type: DataTypes.STRING,
      allowNull: true
    },
    os: {
      type: DataTypes.STRING,
      allowNull: true
    },
    timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'analytics',
    timestamps: false,
    indexes: [
      {
        fields: ['pageId', 'timestamp']
      },
      {
        fields: ['linkId', 'timestamp']
      },
      {
        fields: ['type', 'timestamp']
      }
    ]
  });

  return Analytics;
};