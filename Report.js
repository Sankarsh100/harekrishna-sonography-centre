module.exports = (sequelize, DataTypes) => {
  const Report = sequelize.define('Report', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    reportNumber: {
      type: DataTypes.STRING(20),
      unique: true,
      allowNull: false
    },
    patientId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Patients',
        key: 'id'
      }
    },
    appointmentId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Appointments',
        key: 'id'
      }
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false, // Doctor who created the report
      references: {
        model: 'Users',
        key: 'id'
      }
    },
    reportType: {
      type: DataTypes.ENUM(
        'ultrasound',
        'doppler',
        'pregnancy_scan',
        '3d_4d_scan',
        'biopsy',
        'fnac',
        'other'
      ),
      allowNull: false
    },
    studyType: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    bodyPart: {
      type: DataTypes.STRING(100)
    },
    clinicalHistory: {
      type: DataTypes.TEXT
    },
    technique: {
      type: DataTypes.TEXT
    },
    findings: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    impression: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    recommendations: {
      type: DataTypes.TEXT
    },
    followUpRequired: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    followUpDuration: {
      type: DataTypes.STRING(50) // e.g., "3 months", "6 weeks"
    },
    urgency: {
      type: DataTypes.ENUM('normal', 'urgent', 'critical'),
      defaultValue: 'normal'
    },
    status: {
      type: DataTypes.ENUM('draft', 'preliminary', 'final', 'amended', 'cancelled'),
      defaultValue: 'draft'
    },
    reportedAt: {
      type: DataTypes.DATE
    },
    reviewedAt: {
      type: DataTypes.DATE
    },
    reviewedBy: {
      type: DataTypes.UUID
    },
    images: {
      type: DataTypes.JSON, // Array of image file paths
      defaultValue: []
    },
    attachments: {
      type: DataTypes.JSON, // Array of attachment file paths
      defaultValue: []
    },
    reportFile: {
      type: DataTypes.STRING // PDF report file path
    },
    templateUsed: {
      type: DataTypes.STRING(100)
    },
    qualityScore: {
      type: DataTypes.INTEGER, // 1-10 quality rating
      validate: {
        min: 1,
        max: 10
      }
    },
    comments: {
      type: DataTypes.TEXT
    },
    technicalComments: {
      type: DataTypes.TEXT
    },
    isConfidential: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    printCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    lastPrintedAt: {
      type: DataTypes.DATE
    },
    emailSent: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    emailSentAt: {
      type: DataTypes.DATE
    },
    patientNotified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    notificationMethod: {
      type: DataTypes.ENUM('email', 'sms', 'phone', 'in_person')
    }
  }, {
    timestamps: true,
    paranoid: true, // Soft delete
    hooks: {
      beforeCreate: async (report, options) => {
        // Generate unique report number
        const currentDate = new Date();
        const year = currentDate.getFullYear();
        const month = (currentDate.getMonth() + 1).toString().padStart(2, '0');
        const prefix = `RPT${year}${month}`;

        const lastReport = await Report.findOne({
          where: {
            reportNumber: {
              [sequelize.Sequelize.Op.like]: `${prefix}%`
            }
          },
          order: [['createdAt', 'DESC']],
          transaction: options.transaction
        });

        let nextNumber = 1;
        if (lastReport) {
          const lastNumber = parseInt(lastReport.reportNumber.slice(-4));
          nextNumber = lastNumber + 1;
        }

        report.reportNumber = `${prefix}${nextNumber.toString().padStart(4, '0')}`;
      },
      beforeUpdate: (report) => {
        if (report.changed('status') && report.status === 'final') {
          report.reportedAt = new Date();
        }
      }
    },
    indexes: [
      {
        fields: ['patientId']
      },
      {
        fields: ['appointmentId']
      },
      {
        fields: ['reportType']
      },
      {
        fields: ['status']
      },
      {
        fields: ['createdAt']
      },
      {
        fields: ['urgency', 'status']
      }
    ]
  });

  // Instance methods
  Report.prototype.canEdit = function() {
    return ['draft', 'preliminary'].includes(this.status);
  };

  Report.prototype.canAmend = function() {
    return this.status === 'final';
  };

  Report.prototype.getStatusColor = function() {
    const colors = {
      draft: 'warning',
      preliminary: 'info',
      final: 'success',
      amended: 'primary',
      cancelled: 'danger'
    };
    return colors[this.status] || 'secondary';
  };

  Report.prototype.getUrgencyColor = function() {
    const colors = {
      normal: 'success',
      urgent: 'warning',
      critical: 'danger'
    };
    return colors[this.urgency] || 'secondary';
  };

  Report.prototype.addImage = function(imagePath) {
    const images = this.images || [];
    images.push(imagePath);
    this.images = images;
    return this.save();
  };

  Report.prototype.removeImage = function(imagePath) {
    const images = this.images || [];
    this.images = images.filter(img => img !== imagePath);
    return this.save();
  };

  Report.prototype.addAttachment = function(attachmentPath) {
    const attachments = this.attachments || [];
    attachments.push(attachmentPath);
    this.attachments = attachments;
    return this.save();
  };

  // Class methods
  Report.findByPatient = function(patientId, options = {}) {
    const { limit = 10, offset = 0, status } = options;
    const where = { patientId };
    
    if (status) {
      where.status = status;
    }

    return this.findAndCountAll({
      where,
      limit,
      offset,
      order: [['createdAt', 'DESC']],
      include: [
        { association: 'patient' },
        { association: 'user' },
        { association: 'appointment' }
      ]
    });
  };

  Report.findPendingReports = function() {
    const { Op } = sequelize.Sequelize;
    return this.findAll({
      where: {
        status: {
          [Op.in]: ['draft', 'preliminary']
        }
      },
      order: [['urgency', 'DESC'], ['createdAt', 'ASC']],
      include: [
        { association: 'patient' },
        { association: 'user' }
      ]
    });
  };

  Report.findCriticalReports = function() {
    return this.findAll({
      where: {
        urgency: 'critical',
        status: {
          [sequelize.Sequelize.Op.ne]: 'cancelled'
        }
      },
      order: [['createdAt', 'DESC']],
      include: [
        { association: 'patient' },
        { association: 'user' }
      ]
    });
  };

  Report.getReportStats = function(startDate, endDate) {
    const { Op } = sequelize.Sequelize;
    const where = {};
    
    if (startDate && endDate) {
      where.createdAt = {
        [Op.between]: [startDate, endDate]
      };
    }

    return this.findAll({
      where,
      attributes: [
        'status',
        'reportType',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['status', 'reportType']
    });
  };

  return Report;
};
