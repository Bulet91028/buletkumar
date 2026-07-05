import { BiodataData } from './types';

export const createNewBiodata = (type: 'matrimonial' | 'resume'): BiodataData => {
  const isMatrimonial = type === 'matrimonial';
  const id = 'bio_' + Math.random().toString(36).substr(2, 9);
  const now = new Date().toISOString();

  return {
    id,
    title: isMatrimonial ? 'My Matrimonial Biodata' : 'Professional Resume',
    type,
    templateId: isMatrimonial ? 'shree-ganesha' : 'minimal-slate',
    createdAt: now,
    updatedAt: now,
    design: {
      themeColor: isMatrimonial ? '#800000' : '#1A202C',
      secondaryColor: isMatrimonial ? '#D4AF37' : '#4A5568',
      headerSymbol: isMatrimonial ? 'ganesha' : 'none',
      fontFamily: 'font-serif',
      headerText: isMatrimonial ? '|| Shri Ganeshay Namah ||' : 'CURRICULUM VITAE',
      borderStyle: isMatrimonial ? 'royal' : 'minimal',
    },
    personal: {
      fullName: '',
      dob: '',
      tob: '',
      pob: '',
      height: '',
      weight: '',
      complexion: '',
      bloodGroup: '',
      motherTongue: '',
      languages: [],
      hobbies: [],
    },
    // Only initialized for matrimonial
    astro: isMatrimonial ? {
      rashi: '',
      nakshatra: '',
      charan: '',
      gotra: '',
      nadi: '',
      gan: '',
      manglik: 'No',
    } : undefined,
    educationAndCareer: {
      qualification: '',
      specialization: '',
      college: '',
      occupation: '',
      companyName: '',
      annualIncome: '',
    },
    // Only initialized for matrimonial
    family: isMatrimonial ? {
      fathersName: '',
      fathersOccupation: '',
      mothersName: '',
      mothersOccupation: '',
      brothersCount: 0,
      brothersDetails: '',
      sistersCount: 0,
      sistersDetails: '',
      familyType: 'Nuclear',
      familyValues: 'Traditional',
      familyNativePlace: '',
      familyWealthStatus: '',
    } : undefined,
    contact: {
      phone: '',
      altPhone: '',
      email: '',
      address: '',
      contactPerson: '',
      relationship: '',
    },
    // Expectations for matrimonial, objective for resume
    expectations: isMatrimonial ? {
      partnerQualifications: '',
      partnerOccupation: '',
      partnerHeight: '',
      partnerIncome: '',
      partnerExpectationsText: '',
    } : undefined,
    // Resume specific
    resume: !isMatrimonial ? {
      objective: '',
      experience: [],
      skills: [],
      projects: [],
    } : undefined,
  };
};

// Seed sample biodata for demonstrations
export const getSampleBiodata = (type: 'matrimonial' | 'resume'): BiodataData => {
  const isMatrimonial = type === 'matrimonial';
  const base = createNewBiodata(type);

  if (isMatrimonial) {
    return {
      ...base,
      title: 'Sample Rajesh Sharma Biodata',
      personal: {
        fullName: 'Rajesh Kumar Sharma',
        dob: '1995-10-12',
        tob: '08:45 AM',
        pob: 'New Delhi, India',
        height: "5' 11\" (180 cm)",
        weight: '74 kg',
        complexion: 'Fair',
        bloodGroup: 'B+ Positive',
        motherTongue: 'Hindi',
        languages: ['Hindi', 'English', 'Punjabi'],
        hobbies: ['Reading Books', 'Playing Chess', 'Traveling'],
      },
      astro: {
        rashi: 'Vrishabha (Taurus)',
        nakshatra: 'Rohini',
        charan: '3rd Charan',
        gotra: 'Bhardwaj',
        nadi: 'Antya Nadi',
        gan: 'Manushya Gan',
        manglik: 'No',
      },
      educationAndCareer: {
        qualification: 'B.Tech in Computer Science',
        specialization: 'Software Engineering',
        college: 'Delhi Technological University (DTU)',
        occupation: 'Senior Software Engineer',
        companyName: 'Google India Pvt. Ltd.',
        annualIncome: '₹24,00,000 PA',
      },
      family: {
        fathersName: 'Dr. Anand Prakash Sharma',
        fathersOccupation: 'Retired Chief Medical Officer (Govt.)',
        mothersName: 'Smt. Kavita Sharma',
        mothersOccupation: 'Home Maker (Former School Teacher)',
        brothersCount: 1,
        brothersDetails: 'Amit Sharma (Elder, Married, software architect in Canada)',
        sistersCount: 0,
        sistersDetails: '',
        familyType: 'Nuclear',
        familyValues: 'Moderate',
        familyNativePlace: 'Haridwar, Uttarakhand',
        familyWealthStatus: 'Upper Middle Class (Owns 3BHK in Delhi)',
      },
      contact: {
        phone: '+91 98765 43210',
        altPhone: '+91 98765 43211',
        email: 'rajesh.sharma.95@gmail.com',
        address: 'Sector 15, Rohini, New Delhi - 110085',
        contactPerson: 'Anand Prakash Sharma',
        relationship: 'Father',
      },
      expectations: {
        partnerQualifications: 'Graduate/Post-graduate in any professional field',
        partnerOccupation: 'Working professional preferred (flexible)',
        partnerHeight: "5' 2\" to 5' 8\"",
        partnerIncome: 'Flexible',
        partnerExpectationsText: 'Looking for an educated, family-oriented, and understanding partner with moderate values who balances professional aspirations and family life gracefully.',
      }
    };
  } else {
    return {
      ...base,
      title: 'Sample Resume (Amit Patel)',
      personal: {
        fullName: 'Amit Patel',
        dob: '1998-05-15',
        height: '',
        weight: '',
        complexion: '',
        bloodGroup: '',
        motherTongue: 'Gujarati',
        languages: ['Gujarati', 'Hindi', 'English'],
        hobbies: ['Tech Blogging', 'Photography', 'Volunteering'],
      },
      educationAndCareer: {
        qualification: 'Bachelor of Computer Applications',
        specialization: 'Application Development',
        college: 'Gujarat University',
        occupation: 'Frontend Developer',
        companyName: 'Tech Solutions Ltd',
        annualIncome: '₹8,50,000 PA',
      },
      contact: {
        phone: '+91 91234 56789',
        email: 'amit.patel.dev@gmail.com',
        address: 'Satellite Road, Ahmedabad, Gujarat - 380015',
      },
      resume: {
        objective: 'Self-motivated and detail-oriented Frontend Developer seeking a challenging role to leverage 3+ years of expertise in React, TypeScript, and modern styling libraries to craft highly interactive and high-performance web applications.',
        experience: [
          {
            company: 'Creative Web Corp',
            role: 'Associate UI Developer',
            duration: 'June 2023 - Present',
            description: 'Refactored legacied codebases to modern React, boosting overall page load speed by 35%. Built custom charting modules and modular UI frameworks using Tailwind CSS.'
          },
          {
            company: 'InnoTech Solutions',
            role: 'Junior Frontend Intern',
            duration: 'Jan 2022 - May 2023',
            description: 'Collaborated with senior designers to implement design system tokens and build responsive landing pages for international e-commerce clients.'
          }
        ],
        skills: ['React', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Redux', 'Git & GitHub', 'RESTful APIs', 'Responsive Web Design'],
        projects: [
          {
            title: 'Bento Dashboard System',
            description: 'An elegant personal workspace dashboard with customizable modular cards, responsive resize observers, and local caching.',
            techStack: 'React, Tailwind, LocalStorage'
          },
          {
            title: 'Minimalist Markdown Editor',
            description: 'A beautiful markdown editor with real-time parsed side-by-side previews and custom code syntax highlights.',
            techStack: 'TypeScript, React-Markdown, CSS Grid'
          }
        ]
      }
    };
  }
};
