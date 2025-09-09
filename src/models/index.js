const sequelize = require('../config/database');
const User = require('./User');
const Service = require('./Service');
const Barber = require('./Barber');
const Booking = require('./Booking');

// Define associations
User.hasMany(Booking, { foreignKey: 'userId', as: 'bookings' });
Booking.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Service.hasMany(Booking, { foreignKey: 'serviceId', as: 'bookings' });
Booking.belongsTo(Service, { foreignKey: 'serviceId', as: 'service' });

Barber.hasMany(Booking, { foreignKey: 'barberId', as: 'bookings' });
Booking.belongsTo(Barber, { foreignKey: 'barberId', as: 'barber' });

module.exports = {
  sequelize,
  User,
  Service,
  Barber,
  Booking
};