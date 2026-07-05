export interface BiodataData {
  id: string;
  title: string; // E.g., "My Matrimonial Biodata"
  type: 'matrimonial' | 'resume';
  templateId: string;
  createdAt: string;
  updatedAt: string;
  
  // Custom design preferences
  design: {
    themeColor: string;
    secondaryColor: string;
    headerSymbol: 'ganesha' | 'swastik' | 'om' | 'khanda' | 'ek_onkar' | 'kalash' | 'bismillah' | 'cross' | 'none';
    fontFamily: string;
    headerText: string; // E.g., "|| Shri Ganeshay Namah ||" or "Biodata"
    borderStyle: 'floral' | 'classic' | 'modern' | 'minimal' | 'royal';
    photoUrl?: string;
  };

  // Personal Info
  personal: {
    fullName: string;
    dob: string;
    tob?: string;
    pob?: string;
    height?: string;
    weight?: string;
    complexion?: string;
    bloodGroup?: string;
    motherTongue?: string;
    languages?: string[];
    hobbies?: string[];
  };

  // Astro Details (specific to Matrimonial)
  astro?: {
    rashi?: string;
    nakshatra?: string;
    charan?: string;
    gotra?: string;
    nadi?: string;
    devak?: string;
    gan?: string;
    manglik?: 'Yes' | 'No' | 'Anshik' | 'Don\'t Know' | 'No Info';
  };

  // Education & Professional details
  educationAndCareer: {
    qualification: string;
    specialization?: string;
    college?: string;
    occupation: string;
    companyName?: string;
    annualIncome?: string;
  };

  // Family details (specific to Matrimonial)
  family?: {
    fathersName: string;
    fathersOccupation?: string;
    mothersName: string;
    mothersOccupation?: string;
    brothersCount?: number;
    brothersDetails?: string;
    sistersCount?: number;
    sistersDetails?: string;
    familyType?: 'Joint' | 'Nuclear';
    familyValues?: 'Traditional' | 'Moderate' | 'Liberal' | 'Orthodox';
    familyNativePlace?: string;
    familyWealthStatus?: string;
  };

  // Contact Info
  contact: {
    phone: string;
    altPhone?: string;
    email?: string;
    address: string;
    contactPerson?: string;
    relationship?: string;
  };

  // Partner expectations or Objective
  expectations?: {
    partnerQualifications?: string;
    partnerOccupation?: string;
    partnerHeight?: string;
    partnerIncome?: string;
    partnerExpectationsText?: string;
  };

  // General resume details (specific to Resume)
  resume?: {
    objective?: string;
    experience?: Array<{
      company: string;
      role: string;
      duration: string;
      description: string;
    }>;
    skills?: string[];
    projects?: Array<{
      title: string;
      description: string;
      techStack?: string;
    }>;
  };

  // User customization capabilities
  customLabels?: Record<string, string>;
  excludedFields?: string[];
  fieldOrder?: Record<string, string[]>;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  createdAt: string;
}

export type ViewType = 
  | 'home' 
  | 'login' 
  | 'register' 
  | 'dashboard' 
  | 'create' 
  | 'edit' 
  | 'preview' 
  | 'templates' 
  | 'profile' 
  | 'contact' 
  | 'about' 
  | 'privacy' 
  | 'terms' 
  | '404';

export interface BiodataTemplate {
  id: string;
  name: string;
  category: 'traditional' | 'modern' | 'minimal' | 'royal';
  themeColor: string;
  secondaryColor: string;
  borderStyle: 'floral' | 'classic' | 'modern' | 'minimal' | 'royal';
  description: string;
  previewImage: string;
}
