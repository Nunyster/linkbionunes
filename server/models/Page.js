const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Page = sequelize.define('Page', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [1, 100]
      }
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [1, 100],
        is: /^[a-z0-9-]+$/
      }
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    avatar: {
      type: DataTypes.STRING,
      allowNull: true
    },
    backgroundImage: {
      type: DataTypes.STRING,
      allowNull: true
    },
    backgroundColor: {
      type: DataTypes.STRING,
      defaultValue: '#ffffff'
    },
    textColor: {
      type: DataTypes.STRING,
      defaultValue: '#000000'
    },
    buttonStyle: {
      type: DataTypes.JSON,
      defaultValue: {
        backgroundColor: '#000000',
        textColor: '#ffffff',
        borderRadius: '8px',
        fontSize: '16px',
        padding: '12px 24px'
      }
    },
    customCss: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    isPublic: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    customDomain: {
      type: DataTypes.STRING,
      allowNull: true
    },
    seoTitle: {
      type: DataTypes.STRING,
      allowNull: true
    },
    seoDescription: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    seoKeywords: {
      type: DataTypes.STRING,
      allowNull: true
    },
    viewCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    socialLinks: {
      type: DataTypes.JSON,
      defaultValue: {}
    }
  }, {
    tableName: 'pages',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['userId', 'slug']
      },
      {
        fields: ['customDomain']
      }
    ]
  });

  return Page;
};