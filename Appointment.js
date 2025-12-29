const moment = require('moment');

module.exports = (sequelize, DataTypes) => {
  const Appointment = sequelize.define('Appointment', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    appointmentNumber: {
      type: DataTypes.STRING(20),
      unique: true,
      allowNull: false
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: true, // Allow null for walk-in appointments
      references: {
        model: 'Users',
        key: 'id'
      }
    },
    patientId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Patients',
        key: 'id'
      }
    },
    serviceId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Services',
        key: 'id'
      }
    },
    appointmentDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        isAfter: moment().subtract(1, 'day').format('YYYY-MM-DD') // Cannot book past dates
      }
    },
    appointmentTime: {
      type: DataTypes.TIME,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('scheduled', 'confirmed', 'in-progress', 'completed', 'cancelled', 'no-show'),
      defaultValue: 'scheduled'
    },
    priority: {
      type: DataTypes.ENUM('normal', 'urgent', 'emergency'),
      defaultValue: 'normal'
    },
    bookingType: {
      type: DataTypes.ENUM('online', 'phone', 'walk-in', 'referral'),
      defaultValue: 'online'
    },
    duration: {
      type: DataTypes.INTEGER, // in minutes
      defaultValue: 30
    },
    symptoms: {
      type: DataTypes.TEXT
    },
    clinicalHistory: {
      type: DataTypes.TEXT
    },
    referredBy: {
      type: DataTypes.STRING(100)
    },
    specialInstructions: {
      type: DataTypes.TEXT
    },
    fees: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0.00
    },
    paymentStatus: {
      type: DataTypes.ENUM('pending', 'partial', 'paid', 'refunded'),
      defaultValue: 'pending'
    },
    paymentMethod: {
      type: DataTypes.ENUM('cash', 'card', 'upi', 'online', 'insurance')
    },
    reminderSent: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    reminderSentAt: {
      type: DataTypes.DATE
    },
    followUpRequired: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    followUpDate: {
      type: DataTypes.DATEONLY
    },
    notes: {
      type: DataTypes.TEXT
    },
    cancelledAt: {
      type: DataTypes.DATE
    },
    cancelledBy: {
      type: DataTypes.UUID
    },
    cancellationReason: {
      type: DataTypes.STRING(500)
    },
    checkedInAt: {
      type: DataTypes.DATE
    },
    completedAt: {
      type: DataTypes.DATE
    }
  }, {
    timestamps: true,
    paranoid: true, // Soft delete
    hooks: {
      beforeCreate: async (appointment, options) => {
        // Generate unique appointment number
        const currentDate = moment().format('YYYYMMDD');
        const lastAppointment = await Appointment.findOne({
          where: {
            appointmentNumber: {
              [sequelize.Sequelize.Op.like]: `APT${currentDate}%`
            }
          },
          order: [['createdAt', 'DESC']],
          transaction: options.transaction
        });

        let nextNumber = 1;
        if (lastAppointment) {
          const lastNumber = parseInt(lastAppointment.appointmentNumber.slice(-3));
          nextNumber = lastNumber + 1;
        }

        appointment.appointmentNumber = `APT${currentDate}${nextNumber.toString().padStart(3, '0')}`;
      }
    },
    indexes: [
      {
        fields: ['appointmentDate', 'appointmentTime']
      },
      {
        fields: ['patientId']
      },
      {
        fields: ['status']
      },
      {
        fields: ['appointmentDate', 'status']
      }
    ]
  });

  // Instance methods
  Appointment.prototype.getFormattedDateTime = function() {
    return moment(`${this.appointmentDate} ${this.appointmentTime}`)
      .format('YYYY-MM-DD HH:mm:ss');
  };

  Appointment.prototype.isToday = function() {
    return moment(this.appointmentDate).isSame(moment(), 'day');
  };

  Appointment.prototype.isUpcoming = function() {
    const appointmentDateTime = moment(`${this.appointmentDate} ${this.appointmentTime}`);
    return appointmentDateTime.isAfter(moment());
  };

  Appointment.prototype.canCancel = function() {
    const appointmentDateTime = moment(`${this.appointmentDate} ${this.appointmentTime}`);
    const hoursUntilAppointment = appointmentDateTime.diff(moment(), 'hours');
    
    // Can cancel if appointment is more than 2 hours away
    return hoursUntilAppointment > 2 && this.status === 'scheduled';
  };

  Appointment.prototype.canReschedule = function() {
    const appointmentDateTime = moment(`${this.appointmentDate} ${this.appointmentTime}`);
    const hoursUntilAppointment = appointmentDateTime.diff(moment(), 'hours');
    
    // Can reschedule if appointment is more than 4 hours away
    return hoursUntilAppointment > 4 && ['scheduled', 'confirmed'].includes(this.status);
  };

  // Class methods
  Appointment.findByDate = function(date) {
    return this.findAll({
      where: {
        appointmentDate: date,
        status: {
          [sequelize.Sequelize.Op.ne]: 'cancelled'
        }
      },
      order: [['appointmentTime', 'ASC']],
      include: [
        { association: 'patient' },
        { association: 'service' }
      ]
    });
  };

  Appointment.findTodaysAppointments = function() {
    const today = moment().format('YYYY-MM-DD');
    return this.findByDate(today);
  };

  Appointment.findUpcomingAppointments = function(days = 7) {
    const { Op } = sequelize.Sequelize;
    const startDate = moment().format('YYYY-MM-DD');
    const endDate = moment().add(days, 'days').format('YYYY-MM-DD');

    return this.findAll({
      where: {
        appointmentDate: {
          [Op.between]: [startDate, endDate]
        },
        status: {
          [Op.in]: ['scheduled', 'confirmed']
        }
      },
      order: [['appointmentDate', 'ASC'], ['appointmentTime', 'ASC']],
      include: [
        { association: 'patient' },
        { association: 'service' }
      ]
    });
  };

  Appointment.checkTimeSlotAvailable = function(date, time, serviceId, excludeId = null) {
    const { Op } = sequelize.Sequelize;
    const where = {
      appointmentDate: date,
      appointmentTime: time,
      serviceId,
      status: {
        [Op.ne]: 'cancelled'
      }
    };

    if (excludeId) {
      where.id = { [Op.ne]: excludeId };
    }

    return this.findOne({ where }).then(appointment => !appointment);
  };

  return Appointment;
};
