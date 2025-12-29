const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');

// Database configuration
const databaseConfig = {
  development: {
    dialect: 'sqlite',
    storage: path.join(__dirname, '../../database.db'),
    logging: console.log
  },
  production: {
    url: process.env.DATABASE_URL,
    dialect: 'postgres',
    logging: false,
    dialectOptions: {
      ssl: process.env.NODE_ENV === 'production' ? {
        require: true,
        rejectUnauthorized: false
      } : false
    }
  }
};

// Initialize Sequelize
const env = process.env.NODE_ENV || 'development';
const config = databaseConfig[env];

let sequelize;
if (config.url) {
  sequelize = new Sequelize(config.url, config);
} else {
  sequelize = new Sequelize(config);
}

// Test connection
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection has been established successfully.');
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
  }
};

// Import models
const User = require('../models/User')(sequelize, DataTypes);
const Patient = require('../models/Patient')(sequelize, DataTypes);
const Appointment = require('../models/Appointment')(sequelize, DataTypes);
const Report = require('../models/Report')(sequelize, DataTypes);
const Service = require('../models/Service')(sequelize, DataTypes);

// Define associations
const defineAssociations = () => {
  // User associations
  User.hasMany(Appointment, { foreignKey: 'userId', as: 'appointments' });
  User.hasMany(Report, { foreignKey: 'userId', as: 'reports' });
  
  // Patient associations
  Patient.hasMany(Appointment, { foreignKey: 'patientId', as: 'appointments' });
  Patient.hasMany(Report, { foreignKey: 'patientId', as: 'reports' });
  
  // Appointment associations
  Appointment.belongsTo(User, { foreignKey: 'userId', as: 'user' });
  Appointment.belongsTo(Patient, { foreignKey: 'patientId', as: 'patient' });
  Appointment.belongsTo(Service, { foreignKey: 'serviceId', as: 'service' });
  
  // Report associations
  Report.belongsTo(User, { foreignKey: 'userId', as: 'user' });
  Report.belongsTo(Patient, { foreignKey: 'patientId', as: 'patient' });
  Report.belongsTo(Appointment, { foreignKey: 'appointmentId', as: 'appointment' });
  
  // Service associations
  Service.hasMany(Appointment, { foreignKey: 'serviceId', as: 'appointments' });
};

defineAssociations();

module.exports = {
  sequelize,
  User,
  Patient,
  Appointment,
  Report,
  Service,
  testConnection
};
