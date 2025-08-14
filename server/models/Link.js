const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Link = sequelize.define('Link', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    pageId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    url: {
      type: DataTypes.STRING,
      allowNull: true // null para sub-links internos
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    icon: {
      type: DataTypes.STRING,
      allowNull: true
    },
    thumbnail: {
      type: DataTypes.STRING,
      allowNull: true
    },
    type: {
      type: DataTypes.ENUM('external', 'internal', 'modal'),
      defaultValue: 'external'
    },
    modalContent: {
      type: DataTypes.JSON,
      allowNull: true // { type: 'image|video', content: 'url', title: 'string' }
    },
    internalContent: {
      type: DataTypes.TEXT,
      allowNull: true // HTML content para sub-links internos
    },
    position: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    clickCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    style: {
      type: DataTypes.JSON,
      defaultValue: {} // estilos customizados para este link específico
    },
    scheduledStart: {
      type: DataTypes.DATE,
      allowNull: true
    },
    scheduledEnd: {
      type: DataTypes.DATE,
      allowNull: true
    },
    targetBlank: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: 'links',
    timestamps: true,
    indexes: [
      {
        fields: ['pageId', 'position']
      },
      {
        fields: ['pageId', 'isActive']
      }
    ]
  });

  return Link;
};