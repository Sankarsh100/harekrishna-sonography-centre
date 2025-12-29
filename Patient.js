module.exports = (sequelize, DataTypes) => {
  const Patient = sequelize.define('Patient', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    patientId: {
      type: DataTypes.STRING(20),
      unique: true,
      allowNull: false
    },
    firstName: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 50]
      }
    },
    lastName: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 50]
      }
    },
    email: {
      type: DataTypes.STRING(100),
      validate: {
        isEmail: true
      }
    },
    phone: {
      type: DataTypes.STRING(15),
      allowNull: false,
      validate: {
        notEmpty: true,
        isNumeric: true,
        len: [10, 15]
      }
    },
    alternatePhone: {
      type: DataTypes.STRING(15),
      validate: {
        isNumeric: true,
        len: [10, 15]
      }
    },
    dateOfBirth: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    age: {
      type: DataTypes.VIRTUAL,
      get() {
        if (this.dateOfBirth) {
          const today = new Date();
          const birth = new Date(this.dateOfBirth);
          let age = today.getFullYear() - birth.getFullYear();
          const monthDiff = today.getMonth() - birth.getMonth();
          
          if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
          }
          return age;
        }
        return null;
      }
    },
    gender: {
      type: DataTypes.ENUM('male', 'female', 'other'),
      allowNull: false
    },
    bloodGroup: {
      type: DataTypes.ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'unknown'),
      defaultValue: 'unknown'
    },
    maritalStatus: {
      type: DataTypes.ENUM('single', 'married', 'divorced', 'widowed', 'other'),
      defaultValue: 'single'
    },
    occupation: {
      type: DataTypes.STRING(100)
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    city: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    state: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    pincode: {
      type: DataTypes.STRING(10),
      allowNull: false,
      validate: {
        isNumeric: true,
        len: [6, 10]
      }
    },
    emergencyContactName: {
      type: DataTypes.STRING(100)
    },
    emergencyContactPhone: {
      type: DataTypes.STRING(15),
      validate: {
        isNumeric: true,
        len: [10, 15]
      }
    },
    emergencyContactRelation: {
      type: DataTypes.STRING(50)
    },
    medicalHistory: {
      type: DataTypes.TEXT
    },
    allergies: {
      type: DataTypes.TEXT
    },
    currentMedications: {
      type: DataTypes.TEXT
    },
    referredBy: {
      type: DataTypes.STRING(100)
    },
    insuranceProvider: {
      type: DataTypes.STRING(100)
    },
    insuranceNumber: {
      type: DataTypes.STRING(50)
    },
    notes: {
      type: DataTypes.TEXT
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    lastVisit: {
      type: DataTypes.DATE
    },
    totalVisits: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    profileImage: {
      type: DataTypes.STRING
    }
  }, {
    timestamps: true,
    paranoid: true, // Soft delete
    hooks: {
      beforeCreate: async (patient, options) => {
        // Generate unique patient ID
        const currentYear = new Date().getFullYear();
        const lastPatient = await Patient.findOne({
          where: {
            patientId: {
              [sequelize.Sequelize.Op.like]: `HSC${currentYear}%`
            }
          },
          order: [['createdAt', 'DESC']],
          transaction: options.transaction
        });

        let nextNumber = 1;
        if (lastPatient) {
          const lastNumber = parseInt(lastPatient.patientId.slice(-4));
          nextNumber = lastNumber + 1;
        }

        patient.patientId = `HSC${currentYear}${nextNumber.toString().padStart(4, '0')}`;
      }
    }
  });

  // Instance methods
  Patient.prototype.getFullName = function() {
    return `${this.firstName} ${this.lastName}`;
  };

  Patient.prototype.getFullAddress = function() {
    return `${this.address}, ${this.city}, ${this.state} - ${this.pincode}`;
  };

  // Class methods
  Patient.findByPhone = function(phone) {
    return this.findOne({ where: { phone, isActive: true } });
  };

  Patient.findByPatientId = function(patientId) {
    return this.findOne({ where: { patientId, isActive: true } });
  };

  Patient.searchPatients = function(searchTerm) {
    const { Op } = sequelize.Sequelize;
    return this.findAll({
      where: {
        [Op.and]: [
          { isActive: true },
          {
            [Op.or]: [
              { firstName: { [Op.iLike]: `%${searchTerm}%` } },
              { lastName: { [Op.iLike]: `%${searchTerm}%` } },
              { patientId: { [Op.iLike]: `%${searchTerm}%` } },
              { phone: { [Op.like]: `%${searchTerm}%` } },
              { email: { [Op.iLike]: `%${searchTerm}%` } }
            ]
          }
        ]
      },
      order: [['lastName', 'ASC'], ['firstName', 'ASC']]
    });
  };

  return Patient;
};
