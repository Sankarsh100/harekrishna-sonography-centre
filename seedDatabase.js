const { User, Service, Patient } = require('../config/database');

const seedDatabase = async () => {
  try {
    console.log('🌱 Seeding database with initial data...');

    // Create admin user
    const adminUser = await User.findOrCreate({
      where: { email: 'admin@harekrishna.com' },
      defaults: {
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@harekrishna.com',
        phone: '9876543210',
        password: 'admin123',
        role: 'admin',
        emailVerified: true,
        isActive: true
      }
    });

    // Create doctor user
    const doctorUser = await User.findOrCreate({
      where: { email: 'drarvind.radiology@gmail.com' },
      defaults: {
        firstName: 'Dr. Arvind',
        lastName: 'Aghav',
        email: 'drarvind.radiology@gmail.com',
        phone: '9356115517',
        password: 'doctor123',
        role: 'doctor',
        emailVerified: true,
        isActive: true
      }
    });

    console.log('✅ Default users created');

    // Create services
    const services = [
      // General Sonography
      {
        name: 'Whole Abdomen Sonography',
        category: 'general_sonography',
        description: 'Complete abdominal ultrasound examination including liver, gallbladder, pancreas, kidneys, and spleen.',
        shortDescription: 'Complete abdominal ultrasound examination',
        price: 800.00,
        duration: 30,
        icon: '🔍',
        preparationInstructions: 'Fasting required for 6-8 hours before the examination. Empty stomach helps in better visualization.',
        requiresFasting: true,
        fastingHours: 8,
        tags: ['abdomen', 'ultrasound', 'liver', 'kidney']
      },
      {
        name: 'Abdominal & Pelvic Sonography',
        category: 'general_sonography',
        description: 'Combined examination of abdominal and pelvic organs including bladder, uterus, ovaries, and prostate.',
        shortDescription: 'Combined abdominal and pelvic ultrasound',
        price: 1000.00,
        duration: 45,
        icon: '🔍',
        preparationInstructions: 'Drink 3-4 glasses of water 1 hour before exam and do not empty bladder.',
        requiresFullBladder: true,
        tags: ['abdomen', 'pelvis', 'ultrasound', 'bladder']
      },
      {
        name: 'Pediatric Sonography',
        category: 'general_sonography',
        description: 'Specialized ultrasound examination for newborns and children with age-appropriate techniques.',
        shortDescription: 'Specialized ultrasound for children',
        price: 700.00,
        duration: 25,
        icon: '👶',
        ageRestrictions: 'Pediatric (0-18 years)',
        tags: ['pediatric', 'children', 'ultrasound', 'newborn']
      },

      // Pregnancy & Obstetric
      {
        name: 'Routine Pregnancy Scan',
        category: 'pregnancy_obstetric',
        description: 'Standard prenatal ultrasound to monitor fetal development, growth, and maternal health.',
        shortDescription: 'Standard prenatal ultrasound examination',
        price: 1200.00,
        duration: 30,
        icon: '🤱',
        genderRestrictions: 'female',
        tags: ['pregnancy', 'prenatal', 'fetal', 'ultrasound']
      },
      {
        name: 'Fetal Growth Scan',
        category: 'pregnancy_obstetric',
        description: 'Detailed assessment of fetal growth parameters, estimated fetal weight, and growth percentiles.',
        shortDescription: 'Detailed fetal growth assessment',
        price: 1500.00,
        duration: 40,
        icon: '📊',
        genderRestrictions: 'female',
        tags: ['fetal growth', 'pregnancy', 'development', 'weight']
      },
      {
        name: 'NT Scan Sonography',
        category: 'pregnancy_obstetric',
        description: 'Nuchal translucency scan for early detection of chromosomal abnormalities (11-14 weeks).',
        shortDescription: 'Nuchal translucency screening scan',
        price: 2000.00,
        duration: 35,
        icon: '🧬',
        genderRestrictions: 'female',
        tags: ['NT scan', 'chromosomal', 'screening', 'first trimester']
      },
      {
        name: '3D/4D Pregnancy Sonography',
        category: 'pregnancy_obstetric',
        description: 'Advanced 3D/4D imaging for detailed fetal visualization and bonding experience.',
        shortDescription: 'Advanced 3D/4D fetal imaging',
        price: 3000.00,
        discountPrice: 2500.00,
        duration: 45,
        icon: '🎬',
        genderRestrictions: 'female',
        requires3D4D: true,
        tags: ['3D', '4D', 'pregnancy', 'advanced imaging', 'fetal bonding']
      },

      // Doppler Studies
      {
        name: 'Arterial & Venous Doppler',
        category: 'doppler_studies',
        description: 'Comprehensive blood flow assessment in arteries and veins to detect blockages or abnormalities.',
        shortDescription: 'Blood flow assessment in vessels',
        price: 1800.00,
        duration: 45,
        icon: '💓',
        tags: ['doppler', 'blood flow', 'arterial', 'venous']
      },
      {
        name: 'Renal Doppler',
        category: 'doppler_studies',
        description: 'Specialized kidney blood flow study to assess renal artery stenosis and kidney function.',
        shortDescription: 'Kidney blood flow assessment',
        price: 1600.00,
        duration: 35,
        icon: '🫘',
        tags: ['renal', 'kidney', 'doppler', 'blood flow']
      },
      {
        name: 'Carotid Doppler',
        category: 'doppler_studies',
        description: 'Neck artery examination to detect stroke risk and carotid artery disease.',
        shortDescription: 'Neck artery examination for stroke risk',
        price: 1700.00,
        duration: 30,
        icon: '🧠',
        tags: ['carotid', 'stroke', 'neck', 'artery']
      },

      // Organ & Special
      {
        name: 'Breast Sonography',
        category: 'organ_special',
        description: 'Detailed breast ultrasound examination for lumps, masses, or breast health assessment.',
        shortDescription: 'Breast ultrasound examination',
        price: 1200.00,
        duration: 25,
        icon: '🎗️',
        genderRestrictions: 'female',
        tags: ['breast', 'women health', 'cancer screening', 'lumps']
      },
      {
        name: 'Scrotal Sonography',
        category: 'organ_special',
        description: 'Male reproductive organ examination for testicular health, masses, or pain assessment.',
        shortDescription: 'Male reproductive organ examination',
        price: 1000.00,
        duration: 20,
        icon: '👨',
        genderRestrictions: 'male',
        tags: ['scrotal', 'testicular', 'male health', 'reproductive']
      },
      {
        name: 'Thyroid Sonography',
        category: 'organ_special',
        description: 'Thyroid gland examination for nodules, enlargement, or thyroid disorders.',
        shortDescription: 'Thyroid gland examination',
        price: 900.00,
        duration: 20,
        icon: '🦋',
        tags: ['thyroid', 'endocrine', 'nodules', 'gland']
      },
      {
        name: 'Liver Doppler Study',
        category: 'organ_special',
        description: 'Specialized liver blood flow assessment including portal vein and hepatic vessels.',
        shortDescription: 'Liver blood flow assessment',
        price: 1500.00,
        duration: 35,
        icon: '🫀',
        requiresFasting: true,
        fastingHours: 6,
        tags: ['liver', 'hepatic', 'portal vein', 'doppler']
      },

      // Guided Procedures
      {
        name: 'USG Guided FNAC',
        category: 'guided_procedures',
        description: 'Ultrasound-guided fine needle aspiration cytology for tissue sampling.',
        shortDescription: 'Ultrasound-guided needle biopsy',
        price: 2500.00,
        duration: 60,
        icon: '🎯',
        procedure: 'Minimally invasive procedure using ultrasound guidance for accurate tissue sampling.',
        risks: 'Minor bleeding, bruising, infection (rare)',
        tags: ['FNAC', 'biopsy', 'guided', 'cytology']
      },
      {
        name: 'USG Guided Biopsy',
        category: 'guided_procedures',
        description: 'Ultrasound-guided tissue biopsy for histopathological examination.',
        shortDescription: 'Ultrasound-guided tissue biopsy',
        price: 3000.00,
        duration: 75,
        icon: '🔬',
        procedure: 'Precise tissue sampling under ultrasound guidance for diagnostic purposes.',
        risks: 'Bleeding, bruising, infection, pain at biopsy site',
        tags: ['biopsy', 'histopathology', 'guided', 'tissue']
      },
      {
        name: 'USG Guided Fluid Drainage',
        category: 'guided_procedures',
        description: 'Therapeutic drainage of fluid collections under ultrasound guidance.',
        shortDescription: 'Therapeutic fluid drainage procedure',
        price: 3500.00,
        duration: 90,
        icon: '💧',
        procedure: 'Safe removal of abnormal fluid collections using ultrasound guidance.',
        benefits: 'Relief from pressure, diagnostic fluid analysis, therapeutic drainage',
        tags: ['drainage', 'therapeutic', 'fluid', 'guided']
      }
    ];

    for (const serviceData of services) {
      await Service.findOrCreate({
        where: { name: serviceData.name },
        defaults: serviceData
      });
    }

    console.log('✅ Services seeded successfully');

    // Create sample patients
    const patients = [
      {
        firstName: 'Rajesh',
        lastName: 'Sharma',
        email: 'rajesh.sharma@email.com',
        phone: '9876543211',
        dateOfBirth: '1985-03-15',
        gender: 'male',
        address: 'Main Road, Near Bus Stand',
        city: 'Jafrabad',
        state: 'Maharashtra',
        pincode: '431206',
        bloodGroup: 'O+'
      },
      {
        firstName: 'Priya',
        lastName: 'Patil',
        email: 'priya.patil@email.com',
        phone: '9876543212',
        dateOfBirth: '1992-07-22',
        gender: 'female',
        address: 'Station Road, Jafrabad',
        city: 'Jafrabad',
        state: 'Maharashtra',
        pincode: '431206',
        bloodGroup: 'A+',
        maritalStatus: 'married'
      },
      {
        firstName: 'Amit',
        lastName: 'Kumar',
        email: 'amit.kumar@email.com',
        phone: '9876543213',
        dateOfBirth: '1978-11-08',
        gender: 'male',
        address: 'Industrial Area, Jafrabad',
        city: 'Jafrabad',
        state: 'Maharashtra',
        pincode: '431206',
        bloodGroup: 'B+',
        occupation: 'Engineer'
      }
    ];

    for (const patientData of patients) {
      await Patient.findOrCreate({
        where: { phone: patientData.phone },
        defaults: patientData
      });
    }

    console.log('✅ Sample patients created');

  } catch (error) {
    console.error('❌ Seeding failed:', error);
    throw error;
  }
};

module.exports = { seedDatabase };
