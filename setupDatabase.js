const { sequelize, User, Patient, Appointment, Report, Service } = require('../config/database');

const setupDatabase = async () => {
  try {
    console.log('🔧 Setting up database...');

    // Test database connection
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');

    // Sync all models
    await sequelize.sync({ force: false });
    console.log('✅ Database models synchronized.');

    // Create default admin user if not exists
    const adminExists = await User.findOne({ where: { role: 'admin' } });
    
    if (!adminExists) {
      const admin = await User.create({
        firstName: 'Dr. Arvind',
        lastName: 'Aghav',
        email: 'drarvind.radiology@gmail.com',
        phone: '9356115517',
        password: 'admin123',
        role: 'admin',
        isActive: true,
        emailVerified: true
      });
      console.log('✅ Default admin user created:', admin.email);
    }

    // Create default services
    const serviceExists = await Service.findOne();
    if (!serviceExists) {
      await createDefaultServices();
      console.log('✅ Default services created.');
    }

    console.log('🎉 Database setup completed successfully!');
  } catch (error) {
    console.error('❌ Database setup failed:', error);
    process.exit(1);
  }
};

const createDefaultServices = async () => {
  const defaultServices = [
    // General Sonography
    {
      name: 'Whole Abdomen Sonography',
      category: 'general_sonography',
      description: 'Complete abdominal ultrasound examination',
      price: 800.00,
      duration: 30,
      icon: '🔍',
      isActive: true
    },
    {
      name: 'Abdominal & Pelvic Sonography',
      category: 'general_sonography',
      description: 'Combined abdominal and pelvic ultrasound scan',
      price: 1000.00,
      duration: 45,
      icon: '🔍',
      isActive: true
    },
    {
      name: 'Pediatric Sonography',
      category: 'general_sonography',
      description: 'Specialized ultrasound for children',
      price: 700.00,
      duration: 25,
      icon: '👶',
      isActive: true
    },

    // Pregnancy & Obstetric
    {
      name: 'Routine Pregnancy Scan',
      category: 'pregnancy_obstetric',
      description: 'Standard pregnancy ultrasound examination',
      price: 600.00,
      duration: 30,
      icon: '🤱',
      requiresFullBladder: true,
      isActive: true
    },
    {
      name: 'Fetal Growth Scan',
      category: 'pregnancy_obstetric',
      description: 'Detailed fetal development assessment',
      price: 800.00,
      duration: 40,
      icon: '👶',
      isActive: true
    },
    {
      name: 'NT Scan Sonography',
      category: 'pregnancy_obstetric',
      description: 'Nuchal translucency screening',
      price: 1200.00,
      duration: 30,
      icon: '🔬',
      isActive: true
    },
    {
      name: '3D/4D Pregnancy Sonography',
      category: 'pregnancy_obstetric',
      description: 'Advanced 3D/4D fetal imaging',
      price: 1500.00,
      duration: 45,
      icon: '📸',
      requires3D4D: true,
      isActive: true
    },

    // Doppler Studies
    {
      name: 'Arterial & Venous Doppler',
      category: 'doppler_studies',
      description: 'Blood flow assessment in arteries and veins',
      price: 1000.00,
      duration: 30,
      icon: '💓',
      isActive: true
    },
    {
      name: 'Renal Doppler',
      category: 'doppler_studies',
      description: 'Kidney blood flow evaluation',
      price: 900.00,
      duration: 25,
      icon: '🔬',
      isActive: true
    },
    {
      name: 'Carotid Doppler',
      category: 'doppler_studies',
      description: 'Neck artery blood flow study',
      price: 1100.00,
      duration: 30,
      icon: '🫀',
      isActive: true
    },

    // Organ & Special Sonography
    {
      name: 'Breast Sonography',
      category: 'organ_special',
      description: 'Breast tissue ultrasound examination',
      price: 800.00,
      duration: 25,
      icon: '🔍',
      genderRestrictions: 'female',
      isActive: true
    },
    {
      name: 'Scrotal Sonography',
      category: 'organ_special',
      description: 'Testicular ultrasound examination',
      price: 700.00,
      duration: 20,
      icon: '🔍',
      genderRestrictions: 'male',
      isActive: true
    },
    {
      name: 'Follicular Study',
      category: 'organ_special',
      description: 'Ovarian follicle monitoring',
      price: 600.00,
      duration: 15,
      icon: '🔬',
      genderRestrictions: 'female',
      isActive: true
    },

    // Guided Procedures
    {
      name: 'USG Guided FNAC',
      category: 'guided_procedures',
      description: 'Ultrasound guided fine needle aspiration',
      price: 1500.00,
      duration: 45,
      icon: '💉',
      isActive: true
    },
    {
      name: 'USG Guided Biopsy',
      category: 'guided_procedures',
      description: 'Ultrasound guided tissue biopsy',
      price: 2000.00,
      duration: 60,
      icon: '🔬',
      isActive: true
    },
    {
      name: 'USG Guided Tapping',
      category: 'guided_procedures',
      description: 'Ultrasound guided fluid drainage',
      price: 1200.00,
      duration: 30,
      icon: '💧',
      isActive: true
    }
  ];

  for (const serviceData of defaultServices) {
    await Service.create(serviceData);
  }
};

// Run setup if called directly
if (require.main === module) {
  setupDatabase().then(() => {
    process.exit(0);
  });
}

module.exports = { setupDatabase, createDefaultServices };
