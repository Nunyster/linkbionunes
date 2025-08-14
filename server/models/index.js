const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  dialect: 'postgres',
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
});

// Importar modelos
const User = require('./User')(sequelize);
const Page = require('./Page')(sequelize);
const Link = require('./Link')(sequelize);
const Analytics = require('./Analytics')(sequelize);
const Domain = require('./Domain')(sequelize);
const Plan = require('./Plan')(sequelize);

// Definir associações
User.hasMany(Page, { foreignKey: 'userId', as: 'pages' });
Page.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Page.hasMany(Link, { foreignKey: 'pageId', as: 'links' });
Link.belongsTo(Page, { foreignKey: 'pageId', as: 'page' });

Page.hasMany(Analytics, { foreignKey: 'pageId', as: 'analytics' });
Analytics.belongsTo(Page, { foreignKey: 'pageId', as: 'page' });

Link.hasMany(Analytics, { foreignKey: 'linkId', as: 'analytics' });
Analytics.belongsTo(Link, { foreignKey: 'linkId', as: 'link' });

User.hasMany(Domain, { foreignKey: 'userId', as: 'domains' });
Domain.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.belongsTo(Plan, { foreignKey: 'planId', as: 'plan' });
Plan.hasMany(User, { foreignKey: 'planId', as: 'users' });

module.exports = {
  sequelize,
  User,
  Page,
  Link,
  Analytics,
  Domain,
  Plan
};