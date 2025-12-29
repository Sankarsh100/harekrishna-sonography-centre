module.exports = (sequelize, DataTypes) => {
  const Service = sequelize.define('Service', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: true,
        len: [2, 100]
      }
    },
    category: {
      type: DataTypes.ENUM(
        'general_sonography',
        'pregnancy_obstetric',
        'doppler_studies',
        'organ_special',
        'guided_procedures',
        'other'
      ),
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT
    },
    shortDescription: {
      type: DataTypes.STRING(500)
    },
    code: {
      type: DataTypes.STRING(20),
      unique: true
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
      validate: {
        min: 0
      }
    },
    discountPrice: {
      type: DataTypes.DECIMAL(10, 2),
      validate: {
        min: 0
      }
    },
    duration: {
      type: DataTypes.INTEGER, // in minutes
      defaultValue: 30,
      validate: {
        min: 5,
        max: 240
      }
    },
    preparationInstructions: {
      type: DataTypes.TEXT
    },
    procedure: {
      type: DataTypes.TEXT
    },
    risks: {
      type: DataTypes.TEXT
    },
    benefits: {
      type: DataTypes.TEXT
    },
    contraindications: {
      type: DataTypes.TEXT
    },
    followUpInstructions: {
      type: DataTypes.TEXT
    },
    equipment: {
      type: DataTypes.STRING(200)
    },
    requiredFasting: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    fastingHours: {
      type: DataTypes.INTEGER // in hours
    },
    requiresEmptyBladder: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    requiresFullBladder: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    isEmergencyService: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    requires3D4D: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    requiresContrast: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    ageRestrictions: {
      type: DataTypes.STRING(100) // e.g., "Adults only", "Pediatric", "18+"
    },
    genderRestrictions: {
      type: DataTypes.ENUM('male', 'female', 'both'),
      defaultValue: 'both'
    },
    availableDays: {
      type: DataTypes.JSON, // Array of weekday numbers [1,2,3,4,5,6,7]
      defaultValue: [1, 2, 3, 4, 5, 6] // Monday to Saturday
    },
    availableTimeSlots: {
      type: DataTypes.JSON, // Array of time slots
      defaultValue: []
    },
    maxAppointmentsPerDay: {
      type: DataTypes.INTEGER,
      defaultValue: 20
    },
    sortOrder: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    icon: {
      type: DataTypes.STRING(50) // Emoji or icon class
    },
    image: {
      type: DataTypes.STRING(200) // Image URL/path
    },
    tags: {
      type: DataTypes.JSON, // Array of tags for search
      defaultValue: []
    },
    seoTitle: {
      type: DataTypes.STRING(200)
    },
    seoDescription: {
      type: DataTypes.STRING(500)
    },
    seoKeywords: {
      type: DataTypes.STRING(500)
    },
    totalBookings: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    averageRating: {
      type: DataTypes.DECIMAL(3, 2),
      defaultValue: 5.0
    },
    popularityScore: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    }
  }, {
    timestamps: true,
    paranoid: true, // Soft delete
    hooks: {
      beforeCreate: (service) => {
        // Generate service code if not provided
        if (!service.code) {
          const categoryPrefix = service.category.substring(0, 3).toUpperCase();
          const namePrefix = service.name.substring(0, 3).toUpperCase().replace(/\s/g, '');
          const timestamp = Date.now().toString().slice(-6);
          service.code = `${categoryPrefix}${namePrefix}${timestamp}`;
        }
      }
    },
    indexes: [
      {
        fields: ['category']
      },
      {
        fields: ['isActive']
      },
      {
        fields: ['price']
      },
      {
        fields: ['sortOrder']
      },
      {
        fields: ['category', 'isActive']
      }
    ]
  });

  // Instance methods
  Service.prototype.getEffectivePrice = function() {
    return this.discountPrice || this.price;
  };

  Service.prototype.hasDiscount = function() {
    return this.discountPrice && this.discountPrice < this.price;
  };

  Service.prototype.getDiscountPercentage = function() {
    if (!this.hasDiscount()) return 0;
    return Math.round(((this.price - this.discountPrice) / this.price) * 100);
  };

  Service.prototype.isAvailableOnDay = function(dayOfWeek) {
    return this.availableDays.includes(dayOfWeek);
  };

  Service.prototype.getAvailableSlots = function(date) {
    // Implementation would check available time slots for the given date
    return this.availableTimeSlots;
  };

  Service.prototype.incrementBooking = function() {
    this.totalBookings += 1;
    this.popularityScore = this.totalBookings * this.averageRating;
    return this.save();
  };

  // Class methods
  Service.findByCategory = function(category) {
    return this.findAll({
      where: { 
        category, 
        isActive: true 
      },
      order: [['sortOrder', 'ASC'], ['name', 'ASC']]
    });
  };

  Service.findActiveServices = function() {
    return this.findAll({
      where: { isActive: true },
      order: [['category', 'ASC'], ['sortOrder', 'ASC'], ['name', 'ASC']]
    });
  };

  Service.findPopularServices = function(limit = 10) {
    return this.findAll({
      where: { isActive: true },
      order: [['popularityScore', 'DESC'], ['totalBookings', 'DESC']],
      limit
    });
  };

  Service.searchServices = function(searchTerm) {
    const { Op } = sequelize.Sequelize;
    return this.findAll({
      where: {
        [Op.and]: [
          { isActive: true },
          {
            [Op.or]: [
              { name: { [Op.iLike]: `%${searchTerm}%` } },
              { description: { [Op.iLike]: `%${searchTerm}%` } },
              { code: { [Op.iLike]: `%${searchTerm}%` } },
              { tags: { [Op.contains]: [searchTerm.toLowerCase()] } }
            ]
          }
        ]
      },
      order: [['popularityScore', 'DESC'], ['name', 'ASC']]
    });
  };

  Service.getPriceRange = function() {
    return this.findAll({
      where: { isActive: true },
      attributes: [
        [sequelize.fn('MIN', sequelize.col('price')), 'minPrice'],
        [sequelize.fn('MAX', sequelize.col('price')), 'maxPrice'],
        [sequelize.fn('AVG', sequelize.col('price')), 'avgPrice']
      ]
    });
  };

  Service.getServiceStats = function() {
    return this.findAll({
      where: { isActive: true },
      attributes: [
        'category',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count'],
        [sequelize.fn('SUM', sequelize.col('totalBookings')), 'totalBookings'],
        [sequelize.fn('AVG', sequelize.col('price')), 'avgPrice']
      ],
      group: ['category']
    });
  };

  return Service;
};
