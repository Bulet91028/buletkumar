import React, { useState } from 'react';
import { BiodataData, ViewType } from '../types';
import { themeColors, fonts, templates } from '../templates';
import { RenderSymbol } from './Symbols';
import { LanguageType } from '../localization';
import { 
  Save, Eye, Sparkles, User, Star, Briefcase, Users, FileText, Heart, 
  Settings, Loader2, ArrowLeft, Plus, Check, Info, HelpCircle, 
  Edit2, ArrowUp, ArrowDown, Globe, Palette, Sliders
} from 'lucide-react';

interface CreateEditViewProps {
  setView: (view: ViewType) => void;
  currentBiodata: BiodataData;
  onChangeBiodata: (updated: BiodataData) => void;
  saveBiodata: () => void;
  language?: LanguageType;
  setLanguage?: (lang: LanguageType) => void;
}

export const CreateEditView: React.FC<CreateEditViewProps> = ({
  setView,
  currentBiodata,
  onChangeBiodata,
  saveBiodata,
  language = 'en',
  setLanguage,
}) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [showDesignPanel, setShowDesignPanel] = useState<boolean>(false);
  const [isGeneratingBio, setIsGeneratingBio] = useState(false);
  const [aiStyle, setAiStyle] = useState<'modern' | 'traditional' | 'respectful' | 'professional'>('modern');
  const [customPrompt, setCustomPrompt] = useState('');
  const [writingLanguage, setWritingLanguage] = useState<'en' | 'hi' | 'hinglish'>('en');
  const [aiError, setAiError] = useState<string | null>(null);

  const isMatrimonial = currentBiodata.type === 'matrimonial';

  const updateField = (section: string, field: string, value: any) => {
    const updated = { ...currentBiodata };
    if (section === 'root') {
      (updated as any)[field] = value;
    } else {
      (updated as any)[section] = {
        ...(updated as any)[section],
        [field]: value
      };
    }
    onChangeBiodata(updated);
  };

  const handleApplyTemplatePreset = (presetId: string) => {
    const selected = templates.find(t => t.id === presetId);
    if (selected) {
      const updated = {
        ...currentBiodata,
        templateId: selected.id,
        design: {
          ...currentBiodata.design,
          themeColor: selected.themeColor,
          secondaryColor: selected.secondaryColor,
          borderStyle: selected.borderStyle,
          headerSymbol: isMatrimonial ? (selected.id === 'shree-ganesha' ? 'ganesha' : 'swastik') : 'none',
        }
      };
      onChangeBiodata(updated);
    }
  };

  const generateAIBio = async () => {
    setIsGeneratingBio(true);
    setAiError(null);
    try {
      const response = await fetch('/api/generate-bio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: currentBiodata.personal.fullName,
          type: currentBiodata.type,
          qualification: currentBiodata.educationAndCareer.qualification,
          occupation: currentBiodata.educationAndCareer.occupation,
          hobbies: currentBiodata.personal.hobbies || [],
          familyDetails: {
            fathersOccupation: currentBiodata.family?.fathersOccupation,
            mothersOccupation: currentBiodata.family?.mothersOccupation,
          },
          style: aiStyle,
          customPrompt: customPrompt,
          writingLanguage: writingLanguage
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate bio');
      }

      if (data.text) {
        if (isMatrimonial) {
          updateField('expectations', 'partnerExpectationsText', data.text);
        } else {
          updateField('resume', 'objective', data.text);
        }
      }
    } catch (err: any) {
      console.error(err);
      setAiError(err?.message || 'Error communicating with Gemini server. Please make sure GEMINI_API_KEY is configured.');
    } finally {
      setIsGeneratingBio(false);
    }
  };

  const handleSaveAndPreview = () => {
    saveBiodata();
    setView('preview');
  };

  // Customizable inputs rendering core
  const renderCustomizableField = ({
    section,
    field,
    label,
    placeholder,
    type = 'text',
    options = null,
    isTextArea = false,
    sectionKey
  }: {
    section: string;
    field: string;
    label: string;
    placeholder?: string;
    type?: string;
    options?: Array<{ value: string; name: string }> | null;
    isTextArea?: boolean;
    sectionKey: string;
  }) => {
    const isIncluded = !currentBiodata.excludedFields?.includes(field);
    const customLabel = currentBiodata.customLabels?.[field] || label;

    const handleRename = () => {
      const newVal = window.prompt(`Rename label for "${customLabel}":`, customLabel);
      if (newVal !== null) {
        const updated = { ...currentBiodata };
        if (!updated.customLabels) {
          updated.customLabels = {};
        }
        updated.customLabels[field] = newVal;
        onChangeBiodata(updated);
      }
    };

    const handleToggleInclude = () => {
      const updated = { ...currentBiodata };
      if (!updated.excludedFields) {
        updated.excludedFields = [];
      }
      if (updated.excludedFields.includes(field)) {
        updated.excludedFields = updated.excludedFields.filter(f => f !== field);
      } else {
        updated.excludedFields.push(field);
      }
      onChangeBiodata(updated);
    };

    const handleMove = (dir: 'up' | 'down') => {
      const defaultFields: Record<string, string[]> = {
        personal: ['fullName', 'dob', 'tob', 'pob', 'height', 'weight', 'complexion', 'bloodGroup', 'motherTongue', 'languages', 'hobbies'],
        astro: ['rashi', 'nakshatra', 'charan', 'gotra', 'gan', 'nadi', 'devak', 'manglik'],
        career: ['qualification', 'specialization', 'college', 'occupation', 'companyName', 'annualIncome'],
        family: ['fathersName', 'fathersOccupation', 'mothersName', 'mothersOccupation', 'brothersCount', 'brothersDetails', 'sistersCount', 'sistersDetails', 'familyType', 'familyValues', 'familyNativePlace', 'familyWealthStatus'],
        contact: ['phone', 'altPhone', 'email', 'address', 'contactPerson', 'relationship']
      };

      const updated = { ...currentBiodata };
      if (!updated.fieldOrder) {
        updated.fieldOrder = {};
      }
      const order = updated.fieldOrder[sectionKey] ? [...updated.fieldOrder[sectionKey]] : [...defaultFields[sectionKey]];
      const index = order.indexOf(field);
      if (index === -1) return;

      const newIndex = dir === 'up' ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= order.length) return;

      // Swap
      const temp = order[index];
      order[index] = order[newIndex];
      order[newIndex] = temp;

      updated.fieldOrder[sectionKey] = order;
      onChangeBiodata(updated);
    };

    const val = section === 'root' ? (currentBiodata as any)[field] : (currentBiodata as any)[section]?.[field];

    return (
      <div key={field} className={`p-4 rounded-2xl border transition-all ${isIncluded ? 'border-gray-100 bg-white shadow-sm' : 'border-gray-200 bg-gray-50/50 opacity-70'} space-y-2.5 text-left`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5">
            <span className="text-xs sm:text-sm font-bold text-slate-700">{customLabel}</span>
            <button
              type="button"
              onClick={handleRename}
              className="p-1 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded-lg transition-colors cursor-pointer"
              title="Rename Field Label"
            >
              <Edit2 className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex items-center space-x-2">
            {/* Up/Down Sorting Buttons */}
            <div className="flex items-center space-x-1 border border-gray-100 rounded-lg bg-white p-0.5 shadow-sm">
              <button
                type="button"
                onClick={() => handleMove('up')}
                className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded cursor-pointer"
                title="Move Up"
              >
                <ArrowUp className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => handleMove('down')}
                className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded cursor-pointer"
                title="Move Down"
              >
                <ArrowDown className="h-3 w-3" />
              </button>
            </div>

            {/* Checkbox "Include in biodata" */}
            <label className="flex items-center space-x-1 cursor-pointer text-xs text-slate-500 font-medium select-none">
              <input
                type="checkbox"
                checked={isIncluded}
                onChange={handleToggleInclude}
                className="rounded text-rose-600 focus:ring-rose-500 h-3.5 w-3.5 border-gray-300 accent-rose-600"
              />
              <span className="hidden sm:inline">Include</span>
            </label>
          </div>
        </div>

        {isIncluded && (
          <div>
            {isTextArea ? (
              <textarea
                value={val || ''}
                onChange={(e) => updateField(section, field, e.target.value)}
                className="w-full px-3 py-2 border border-gray-100 focus:border-rose-300 focus:ring-1 focus:ring-rose-300 rounded-xl text-sm leading-relaxed outline-none"
                rows={2}
                placeholder={placeholder}
              />
            ) : options ? (
              <select
                value={val || ''}
                onChange={(e) => updateField(section, field, e.target.value)}
                className="w-full px-3 py-2 border border-gray-100 focus:border-rose-300 focus:ring-1 focus:ring-rose-300 rounded-xl text-sm bg-white outline-none"
              >
                {options.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.name}</option>
                ))}
              </select>
            ) : (
              <input
                type={type}
                value={val || ''}
                onChange={(e) => {
                  if (type === 'number') {
                    updateField(section, field, parseInt(e.target.value) || 0);
                  } else if (field === 'languages' || field === 'hobbies') {
                    updateField(section, field, e.target.value.split(',').map(s => s.trim()).filter(Boolean));
                  } else {
                    updateField(section, field, e.target.value);
                  }
                }}
                className="w-full px-3 py-2 border border-gray-100 focus:border-rose-300 focus:ring-1 focus:ring-rose-300 rounded-xl text-sm outline-none"
                placeholder={placeholder}
              />
            )}
          </div>
        )}
      </div>
    );
  };

  const renderSectionCustomFields = (sectionKey: string, fieldsMap: Record<string, any>) => {
    const defaultFields: Record<string, string[]> = {
      personal: ['fullName', 'dob', 'tob', 'pob', 'height', 'weight', 'complexion', 'bloodGroup', 'motherTongue', 'languages', 'hobbies'],
      astro: ['rashi', 'nakshatra', 'charan', 'gotra', 'gan', 'nadi', 'devak', 'manglik'],
      career: ['qualification', 'specialization', 'college', 'occupation', 'companyName', 'annualIncome'],
      family: ['fathersName', 'fathersOccupation', 'mothersName', 'mothersOccupation', 'brothersCount', 'brothersDetails', 'sistersCount', 'sistersDetails', 'familyType', 'familyValues', 'familyNativePlace', 'familyWealthStatus'],
      contact: ['phone', 'altPhone', 'email', 'address', 'contactPerson', 'relationship']
    };

    const order = currentBiodata.fieldOrder?.[sectionKey] || [...defaultFields[sectionKey]];
    
    return (
      <div className="space-y-4">
        {order.map(fieldKey => {
          const config = fieldsMap[fieldKey];
          if (!config) return null;
          return renderCustomizableField({
            ...config,
            sectionKey
          });
        })}
      </div>
    );
  };

  // Maps configuration for customizable fields
  const personalFieldsDefMap: Record<string, any> = {
    fullName: { section: 'personal', field: 'fullName', label: 'Full Name *', placeholder: 'e.g. PRAYAG KUMAR' },
    dob: { section: 'personal', field: 'dob', label: 'Date of Birth', type: 'date' },
    tob: { section: 'personal', field: 'tob', label: 'Time of Birth', placeholder: 'e.g. 10:30 AM' },
    pob: { section: 'personal', field: 'pob', label: 'Place of Birth', placeholder: 'e.g. Pune, Maharashtra' },
    height: { section: 'personal', field: 'height', label: 'Height', placeholder: 'e.g. 5.10' },
    weight: { section: 'personal', field: 'weight', label: 'Weight', placeholder: 'e.g. 68 kg' },
    complexion: { section: 'personal', field: 'complexion', label: 'Complexion', placeholder: 'e.g. Fair' },
    bloodGroup: { section: 'personal', field: 'bloodGroup', label: 'Blood Group', placeholder: 'e.g. O+' },
    motherTongue: { section: 'personal', field: 'motherTongue', label: 'Mother Tongue', placeholder: 'e.g. Marathi' },
    languages: { section: 'personal', field: 'languages', label: 'Languages Spoken', placeholder: 'e.g. Hindi, English, Marathi' },
    hobbies: { section: 'personal', field: 'hobbies', label: 'Hobbies', placeholder: 'e.g. Music, Reading' }
  };

  const astroFieldsDefMap: Record<string, any> = {
    rashi: { section: 'astro', field: 'rashi', label: 'Rashi (Zodiac Sign)', placeholder: 'e.g. Mesh (Aries)' },
    nakshatra: { section: 'astro', field: 'nakshatra', label: 'Nakshatra', placeholder: 'e.g. Ashwini' },
    charan: { section: 'astro', field: 'charan', label: 'Charan', placeholder: 'e.g. 1' },
    gotra: { section: 'astro', field: 'gotra', label: 'Gotra', placeholder: 'e.g. Kashyap' },
    gan: { section: 'astro', field: 'gan', label: 'Gan', placeholder: 'e.g. Dev' },
    nadi: { section: 'astro', field: 'nadi', label: 'Nadi', placeholder: 'e.g. Adi' },
    devak: { section: 'astro', field: 'devak', label: 'Devak', placeholder: 'e.g. Audumbar' },
    manglik: {
      section: 'astro',
      field: 'manglik',
      label: 'Manglik Status',
      options: [
        { value: 'No', name: 'No (Non-Manglik)' },
        { value: 'Yes', name: 'Yes (Manglik)' },
        { value: 'Anshik', name: 'Anshik Manglik (Partial)' },
        { value: 'Don\'t Know', name: 'Don\'t Know' },
        { value: 'No Info', name: 'No Info' }
      ]
    }
  };

  const careerFieldsDefMap: Record<string, any> = {
    qualification: { section: 'educationAndCareer', field: 'qualification', label: 'Highest Qualification', placeholder: 'e.g. B.E. (Mechanical)' },
    specialization: { section: 'educationAndCareer', field: 'specialization', label: 'Specialization / Department', placeholder: 'e.g. Design' },
    college: { section: 'educationAndCareer', field: 'college', label: 'College / University', placeholder: 'e.g. COEP Pune' },
    occupation: { section: 'educationAndCareer', field: 'occupation', label: 'Current Occupation', placeholder: 'e.g. Software Engineer' },
    companyName: { section: 'educationAndCareer', field: 'companyName', label: 'Employer / Company Name', placeholder: 'e.g. Infosys' },
    annualIncome: { section: 'educationAndCareer', field: 'annualIncome', label: 'Annual Income', placeholder: 'e.g. ₹12 Lakh PA' }
  };

  const familyFieldsDefMap: Record<string, any> = {
    fathersName: { section: 'family', field: 'fathersName', label: 'Father\'s Name', placeholder: 'e.g. Mr. Ramesh Kumar' },
    fathersOccupation: { section: 'family', field: 'fathersOccupation', label: 'Father\'s Occupation', placeholder: 'e.g. Government Employee' },
    mothersName: { section: 'family', field: 'mothersName', label: 'Mother\'s Name', placeholder: 'e.g. Smt. Shila Devi' },
    mothersOccupation: { section: 'family', field: 'mothersOccupation', label: 'Mother\'s Occupation', placeholder: 'e.g. Homemaker' },
    brothersCount: { section: 'family', field: 'brothersCount', label: 'Brothers Count', type: 'number' },
    brothersDetails: { section: 'family', field: 'brothersDetails', label: 'Brother Details', isTextArea: true, placeholder: 'e.g. Amit Kumar (Married)' },
    sistersCount: { section: 'family', field: 'sistersCount', label: 'Sisters Count', type: 'number' },
    sistersDetails: { section: 'family', field: 'sistersDetails', label: 'Sister Details', isTextArea: true, placeholder: 'e.g. Sweta Kumar (Unmarried)' },
    familyType: {
      section: 'family',
      field: 'familyType',
      label: 'Family Type',
      options: [
        { value: 'Nuclear', name: 'Nuclear Family' },
        { value: 'Joint', name: 'Joint Family' }
      ]
    },
    familyValues: {
      section: 'family',
      field: 'familyValues',
      label: 'Family Values',
      options: [
        { value: 'Moderate', name: 'Moderate' },
        { value: 'Traditional', name: 'Traditional' },
        { value: 'Liberal', name: 'Liberal' },
        { value: 'Orthodox', name: 'Orthodox' }
      ]
    },
    familyNativePlace: { section: 'family', field: 'familyNativePlace', label: 'Family Native Place', placeholder: 'e.g. Pune, Maharashtra' },
    familyWealthStatus: { section: 'family', field: 'familyWealthStatus', label: 'Family Status / Wealth', placeholder: 'e.g. Upper Middle Class' }
  };

  const contactFieldsDefMap: Record<string, any> = {
    phone: { section: 'contact', field: 'phone', label: 'Mobile Phone', placeholder: 'e.g. +91 98765 43210' },
    altPhone: { section: 'contact', field: 'altPhone', label: 'Alt Contact No', placeholder: 'e.g. +91 98765 00000' },
    email: { section: 'contact', field: 'email', label: 'Email Address', placeholder: 'e.g. candidate@gmail.com' },
    address: { section: 'contact', field: 'address', label: 'Full Postal Address', isTextArea: true, placeholder: 'e.g. Pune, Maharashtra' },
    contactPerson: { section: 'contact', field: 'contactPerson', label: 'Contact Person', placeholder: 'e.g. Father' },
    relationship: { section: 'contact', field: 'relationship', label: 'Relationship', placeholder: 'e.g. Parent' }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Back & Save Actions Panel */}
      <div className="bg-white border border-gray-100 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-sm">
        <div className="flex items-center space-x-3 w-full sm:w-auto text-left">
          <button
            onClick={() => setView('dashboard')}
            className="p-2 hover:bg-rose-50 text-gray-500 hover:text-rose-600 rounded-xl transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <input
              type="text"
              value={currentBiodata.title}
              onChange={(e) => updateField('root', 'title', e.target.value)}
              className="font-bold text-slate-800 text-lg border-b border-transparent hover:border-gray-300 focus:border-rose-500 focus:outline-none px-1"
              placeholder="Enter Biodata Title..."
            />
            <p className="text-gray-400 text-xs px-1">Editing Saved Draft Profile</p>
          </div>
        </div>

        <div className="flex space-x-2 w-full sm:w-auto justify-end">
          <button
            onClick={saveBiodata}
            className="flex items-center justify-center space-x-1.5 px-4 py-2 border border-rose-200 hover:border-rose-300 text-rose-700 bg-rose-50/50 hover:bg-rose-50 rounded-xl font-bold text-sm cursor-pointer transition-colors"
          >
            <Save className="h-4 w-4" />
            <span>Save Draft</span>
          </button>
          <button
            onClick={handleSaveAndPreview}
            className="flex items-center justify-center space-x-1.5 px-4 py-2 bg-[#D05A20] hover:bg-[#b04a18] text-white rounded-xl font-bold text-sm shadow-md cursor-pointer transition-all"
          >
            <Eye className="h-4 w-4" />
            <span>Preview & Download</span>
          </button>
        </div>
      </div>

      {/* STEP INDICATORS WIZARD - MATCHES MOCK */}
      <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 max-w-full overflow-x-auto">
        <div className="flex items-center space-x-1 sm:space-x-4 w-full justify-around md:justify-start">
          
          {/* Step 1 Button */}
          <button
            onClick={() => setCurrentStep(1)}
            className="flex items-center space-x-1.5 sm:space-x-2.5 text-left cursor-pointer focus:outline-none select-none group"
          >
            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all ${
              currentStep === 1 
                ? 'bg-[#D05A20] text-white shadow-md scale-105' 
                : 'bg-amber-50 text-[#7A4B22] border border-amber-200 hover:bg-amber-100/50'
            }`}>
              1
            </span>
            <div className="hidden sm:block">
              <p className={`text-xs font-bold leading-none ${currentStep === 1 ? 'text-[#D05A20]' : 'text-slate-500'}`}>Basic Info</p>
              <p className="text-[10px] text-gray-400 mt-0.5 font-medium">Personal & Astro</p>
            </div>
          </button>

          {/* Line 1 */}
          <div className={`h-0.5 w-8 sm:w-16 transition-colors ${currentStep >= 2 ? 'bg-[#D05A20]' : 'bg-gray-100'}`} />

          {/* Step 2 Button */}
          <button
            onClick={() => setCurrentStep(2)}
            disabled={!isMatrimonial}
            className={`flex items-center space-x-1.5 sm:space-x-2.5 text-left cursor-pointer focus:outline-none select-none group ${!isMatrimonial ? 'opacity-40 cursor-not-allowed' : ''}`}
          >
            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all ${
              currentStep === 2 
                ? 'bg-[#D05A20] text-white shadow-md scale-105' 
                : 'bg-amber-50 text-[#7A4B22] border border-amber-200 hover:bg-amber-100/50'
            }`}>
              2
            </span>
            <div className="hidden sm:block">
              <p className={`text-xs font-bold leading-none ${currentStep === 2 ? 'text-[#D05A20]' : 'text-slate-500'}`}>Family Details</p>
              <p className="text-[10px] text-gray-400 mt-0.5 font-medium">Parents & Siblings</p>
            </div>
          </button>

          {/* Line 2 */}
          <div className={`h-0.5 w-8 sm:w-16 transition-colors ${currentStep >= 3 ? 'bg-[#D05A20]' : 'bg-gray-100'}`} />

          {/* Step 3 Button */}
          <button
            onClick={() => setCurrentStep(3)}
            className="flex items-center space-x-1.5 sm:space-x-2.5 text-left cursor-pointer focus:outline-none select-none group"
          >
            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all ${
              currentStep === 3 
                ? 'bg-[#D05A20] text-white shadow-md scale-105' 
                : 'bg-amber-50 text-[#7A4B22] border border-amber-200 hover:bg-amber-100/50'
            }`}>
              3
            </span>
            <div className="hidden sm:block">
              <p className={`text-xs font-bold leading-none ${currentStep === 3 ? 'text-[#D05A20]' : 'text-slate-500'}`}>Contact & Expectation</p>
              <p className="text-[10px] text-gray-400 mt-0.5 font-medium">Address & AI Bio</p>
            </div>
          </button>

        </div>

        {/* Design drawer trigger button inside step indicators */}
        <button
          onClick={() => setShowDesignPanel(!showDesignPanel)}
          className={`flex items-center space-x-1.5 px-3 py-1.5 border rounded-xl font-bold text-xs transition-all cursor-pointer ${
            showDesignPanel 
              ? 'border-[#D05A20] bg-amber-50 text-[#D05A20]' 
              : 'border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Palette className="h-4 w-4" />
          <span>{showDesignPanel ? 'Hide Design Settings' : 'Custom Card Styles'}</span>
        </button>
      </div>

      {/* Editor Main BENTO-split (Forms on Left, Preview on Right for Large Screens) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: THE STEP-BY-STEP FORMS */}
        <div className="lg:col-span-7 space-y-6">

          {/* COLLAPSED DESIGN SETTINGS DRAWER PANEL */}
          {showDesignPanel && (
            <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 text-left animate-in slide-in-from-top duration-300">
              <div className="border-b border-gray-100 pb-4">
                <h3 className="font-serif font-bold text-lg text-slate-800 flex items-center space-x-2">
                  <Palette className="h-5 w-5 text-[#D05A20]" />
                  <span>Customize Template & Appearance</span>
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm">Select pre-designed themes or fine-tune individual visual boundaries.</p>
              </div>

              {/* Templates presets quick apply */}
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-bold text-slate-700">Preset Templates</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {templates.filter(t => isMatrimonial ? t.category !== 'minimal' : t.category === 'minimal').map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleApplyTemplatePreset(preset.id)}
                      className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                        currentBiodata.templateId === preset.id 
                          ? 'border-rose-500 bg-rose-50/20 shadow-sm' 
                          : 'border-gray-100 hover:border-rose-100 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center space-x-1">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: preset.themeColor }}></span>
                        <span className="text-[10px] sm:text-xs font-semibold text-slate-700 line-clamp-1">{preset.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Theme primary color selector */}
                <div className="space-y-2">
                  <label className="text-xs sm:text-sm font-bold text-slate-700">Theme/Primary Color</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={currentBiodata.design.themeColor}
                      onChange={(e) => updateField('design', 'themeColor', e.target.value)}
                      className="w-10 h-10 border border-gray-200 rounded-xl cursor-pointer bg-transparent"
                    />
                    <input
                      type="text"
                      value={currentBiodata.design.themeColor}
                      onChange={(e) => updateField('design', 'themeColor', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-100 rounded-xl text-sm"
                      placeholder="#800000"
                    />
                  </div>
                </div>

                {/* Theme secondary color selector */}
                <div className="space-y-2">
                  <label className="text-xs sm:text-sm font-bold text-slate-700">Accent/Secondary Color</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={currentBiodata.design.secondaryColor}
                      onChange={(e) => updateField('design', 'secondaryColor', e.target.value)}
                      className="w-10 h-10 border border-gray-200 rounded-xl cursor-pointer bg-transparent"
                    />
                    <input
                      type="text"
                      value={currentBiodata.design.secondaryColor}
                      onChange={(e) => updateField('design', 'secondaryColor', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-100 rounded-xl text-sm"
                      placeholder="#D4AF37"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Font picker */}
                <div className="space-y-2">
                  <label className="text-xs sm:text-sm font-bold text-slate-700">Font Family</label>
                  <select
                    value={currentBiodata.design.fontFamily}
                    onChange={(e) => updateField('design', 'fontFamily', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-100 rounded-xl text-sm bg-white"
                  >
                    {fonts.map(font => (
                      <option key={font.value} value={font.value}>{font.name}</option>
                    ))}
                  </select>
                </div>

                {/* Border Style picker */}
                <div className="space-y-2">
                  <label className="text-xs sm:text-sm font-bold text-slate-700">Decorative Frame Border</label>
                  <select
                    value={currentBiodata.design.borderStyle}
                    onChange={(e) => updateField('design', 'borderStyle', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-100 rounded-xl text-sm bg-white"
                  >
                    <option value="royal">Royal Traditional Double Frame</option>
                    <option value="floral">Soft Floral Frame</option>
                    <option value="classic">Thick Traditional Frame</option>
                    <option value="modern">Modern Minimal Single Line</option>
                    <option value="minimal">No Frame (Clean)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 1: BASIC INFO */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              
              {/* CHOOSE YOUR LANGUAGE HEADER - MATCHES MOCK */}
              <div className="bg-[#FAF3EA] border border-[#ECD9C3] rounded-3xl p-6 space-y-4 text-left">
                <div className="flex items-center space-x-2 text-[#7A4B22]">
                  <Globe className="h-5 w-5 text-amber-600" />
                  <span className="font-serif font-bold text-base">Choose your language / भाषा निवडा</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { code: 'en', name: 'English' },
                    { code: 'mr', name: 'मराठी' },
                    { code: 'hi', name: 'हिंदी' },
                    { code: 'gu', name: 'ગુજરાતી' },
                    { code: 'te', name: 'తెలుగు' },
                    { code: 'bn', name: 'বাংলা' }
                  ].map(langOption => {
                    const isSelected = language === langOption.code;
                    return (
                      <button
                        key={langOption.code}
                        type="button"
                        onClick={() => setLanguage && setLanguage(langOption.code as any)}
                        className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#D05A20] text-white border-[#D05A20] shadow-sm'
                            : 'bg-white text-[#7A4B22] border-[#ECD9C3] hover:bg-amber-50/50'
                        }`}
                      >
                        {langOption.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* AUSPICIOUS SYMBOL & PORTRAIT CONFIGURATION */}
              <div className="bg-white border border-gray-100 rounded-3xl p-6 space-y-4 shadow-sm text-left">
                <div className="flex items-center space-x-2 text-slate-800 pb-3 border-b border-gray-50">
                  <Sliders className="h-5 w-5 text-[#D05A20]" />
                  <h3 className="font-serif font-bold text-base">Auspicious Header & Title</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Biodata Title */}
                  <div className="space-y-2">
                    <label className="text-xs sm:text-sm font-bold text-slate-700 flex items-center space-x-1">
                      <span>Biodata Title</span>
                    </label>
                    <input
                      type="text"
                      value={currentBiodata.title}
                      onChange={(e) => updateField('root', 'title', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-100 rounded-xl text-sm outline-none focus:ring-1 focus:ring-rose-300"
                      placeholder="e.g. Biodata"
                    />
                  </div>

                  {/* God Name */}
                  <div className="space-y-2">
                    <label className="text-xs sm:text-sm font-bold text-slate-700">Auspicious Header Text</label>
                    <input
                      type="text"
                      value={currentBiodata.design.headerText}
                      onChange={(e) => updateField('design', 'headerText', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-100 rounded-xl text-sm outline-none focus:ring-1 focus:ring-rose-300"
                      placeholder="e.g. || Shri Ganeshay Namah ||"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* God Photo / Symbol Selection */}
                  <div className="space-y-2">
                    <label className="text-xs sm:text-sm font-bold text-slate-700">Auspicious Symbol</label>
                    <select
                      value={currentBiodata.design.headerSymbol}
                      onChange={(e) => updateField('design', 'headerSymbol', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-100 rounded-xl text-sm bg-white outline-none focus:ring-1 focus:ring-rose-300"
                    >
                      <option value="ganesha">Shree Ganesha (Hindu)</option>
                      <option value="swastik">Swastik (Auspicious Hindu)</option>
                      <option value="om">Om Symbol (Hindu Divine)</option>
                      <option value="khanda">Khanda Symbol (Sikhism)</option>
                      <option value="ek_onkar">Ek Onkar (Sikh Divine)</option>
                      <option value="kalash">Mangal Kalash (Hindu Tradition)</option>
                      <option value="bismillah">Bismillah / Crescent (Islam)</option>
                      <option value="cross">Holy Cross (Christian)</option>
                      <option value="none">Elegant Hearts (Neutral)</option>
                    </select>
                  </div>

                  {/* Portrait photo selector */}
                  <div className="space-y-2">
                    <label className="text-xs sm:text-sm font-bold text-slate-700">Profile Portrait Photo (Optional)</label>
                    <div className="flex items-center space-x-2">
                      {currentBiodata.design.photoUrl && (
                        <img
                          src={currentBiodata.design.photoUrl}
                          alt="Preview"
                          className="w-10 h-10 object-cover rounded-lg border border-gray-200"
                          referrerPolicy="no-referrer"
                        />
                      )}
                      <input
                        type="text"
                        value={currentBiodata.design.photoUrl || ''}
                        onChange={(e) => updateField('design', 'photoUrl', e.target.value)}
                        className="flex-grow px-3 py-2 border border-gray-100 rounded-xl text-sm outline-none focus:ring-1 focus:ring-rose-300"
                        placeholder="Paste image web URL..."
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* PERSONAL DETAILS SECTION */}
              <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 text-left">
                <div className="border-b border-gray-100 pb-3 flex items-center space-x-2">
                  <User className="h-5 w-5 text-[#D05A20]" />
                  <h3 className="font-serif font-bold text-lg text-slate-800">Personal Details</h3>
                </div>
                {renderSectionCustomFields('personal', personalFieldsDefMap)}
              </div>

              {/* ASTRO/KUNDALI DETAILS SECTION */}
              {isMatrimonial && (
                <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 text-left">
                  <div className="border-b border-gray-100 pb-3 flex items-center space-x-2">
                    <Star className="h-5 w-5 text-[#D05A20]" />
                    <h3 className="font-serif font-bold text-lg text-slate-800">Kundali & Astro Details</h3>
                  </div>
                  {renderSectionCustomFields('astro', astroFieldsDefMap)}
                </div>
              )}

              {/* EDUCATION & CAREER DETAILS SECTION */}
              <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 text-left">
                <div className="border-b border-gray-100 pb-3 flex items-center space-x-2">
                  <Briefcase className="h-5 w-5 text-[#D05A20]" />
                  <h3 className="font-serif font-bold text-lg text-slate-800">Education & Professional Background</h3>
                </div>
                {renderSectionCustomFields('career', careerFieldsDefMap)}
              </div>

              {/* Bottom Nav */}
              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={() => setCurrentStep(isMatrimonial ? 2 : 3)}
                  className="px-6 py-2.5 bg-[#D05A20] hover:bg-[#b04a18] text-white font-bold rounded-xl text-xs sm:text-sm cursor-pointer shadow-md transition-all"
                >
                  Continue to Next Step
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: FAMILY BACKGROUND */}
          {currentStep === 2 && isMatrimonial && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 text-left">
                <div className="border-b border-gray-100 pb-3 flex items-center space-x-2">
                  <Users className="h-5 w-5 text-[#D05A20]" />
                  <h3 className="font-serif font-bold text-lg text-slate-800">Family Details & Wealth</h3>
                </div>
                {renderSectionCustomFields('family', familyFieldsDefMap)}
              </div>

              {/* Bottom Nav */}
              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="px-6 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold rounded-xl text-xs sm:text-sm cursor-pointer transition-all"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="px-6 py-2.5 bg-[#D05A20] hover:bg-[#b04a18] text-white font-bold rounded-xl text-xs sm:text-sm cursor-pointer shadow-md transition-all"
                >
                  Continue to Next Step
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: CONTACT & PARTNER EXPECTATIONS */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              {/* CONTACT DETAILS SECTION */}
              <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 text-left">
                <div className="border-b border-gray-100 pb-3 flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-[#D05A20]" />
                  <h3 className="font-serif font-bold text-lg text-slate-800">Contact Information</h3>
                </div>
                {renderSectionCustomFields('contact', contactFieldsDefMap)}
              </div>

              {/* PARTNER EXPECTATIONS & AI BIO WRITER */}
              <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 text-left">
                <div className="border-b border-gray-100 pb-3 flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-[#D05A20]" />
                  <h3 className="font-serif font-bold text-lg text-slate-800">
                    {isMatrimonial ? 'Partner Expectations / About Me' : 'Summary & Career Objective'}
                  </h3>
                </div>

                {isMatrimonial && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4">
                    <div className="space-y-2 text-left">
                      <label className="text-xs sm:text-sm font-bold text-slate-700">Partner Qualification</label>
                      <input
                        type="text"
                        value={currentBiodata.expectations?.partnerQualifications || ''}
                        onChange={(e) => updateField('expectations', 'partnerQualifications', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-100 rounded-xl text-sm outline-none focus:ring-1 focus:ring-rose-300"
                        placeholder="e.g. Graduate/Post-Graduate"
                      />
                    </div>

                    <div className="space-y-2 text-left">
                      <label className="text-xs sm:text-sm font-bold text-slate-700">Partner Occupation</label>
                      <input
                        type="text"
                        value={currentBiodata.expectations?.partnerOccupation || ''}
                        onChange={(e) => updateField('expectations', 'partnerOccupation', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-100 rounded-xl text-sm outline-none focus:ring-1 focus:ring-rose-300"
                        placeholder="e.g. Salaried Employee Preferred"
                      />
                    </div>
                  </div>
                )}

                {/* THE ASTONISHING GEMINI AI BIO GENERATOR BOX! */}
                <div className="bg-gradient-to-tr from-slate-950 to-amber-950 p-6 rounded-3xl text-white space-y-4 shadow-xl">
                  <div className="flex items-center space-x-2">
                    <div className="bg-[#D05A20] p-2 rounded-xl text-white">
                      <Sparkles className="h-5 w-5 text-amber-200 fill-amber-200" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Gemini AI Bio Writer Assistant</h4>
                      <p className="text-slate-300 text-[11px] sm:text-xs">
                        {isMatrimonial 
                          ? 'Generate an elegant, polished description about me based on your entered parameters.' 
                          : 'Draft a professional executive summary for recruiters.'}
                      </p>
                    </div>
                  </div>

                  {aiError && (
                    <div className="bg-red-500/20 border border-red-500/40 p-3 rounded-xl text-xs text-red-200">
                      {aiError}
                    </div>
                  )}

                  <div className="space-y-3 pt-2">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                      <div>
                        <label className="block text-slate-300 mb-1 font-semibold">Writing Tone</label>
                        <select
                          value={aiStyle}
                          onChange={(e) => setAiStyle(e.target.value as any)}
                          className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 text-white rounded-lg text-xs"
                        >
                          {isMatrimonial ? (
                            <>
                              <option value="modern">Modern & Progressive</option>
                              <option value="traditional">Traditional values-focused</option>
                              <option value="respectful">Respectful & Family-oriented</option>
                            </>
                          ) : (
                            <>
                              <option value="professional">Professional & Technical</option>
                              <option value="modern">Sleek & Action-oriented</option>
                            </>
                          )}
                        </select>
                      </div>

                      <div>
                        <label className="block text-slate-300 mb-1 font-semibold">Language Style</label>
                        <select
                          value={writingLanguage}
                          onChange={(e) => setWritingLanguage(e.target.value as any)}
                          className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 text-white rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-rose-500"
                        >
                          <option value="en">English</option>
                          <option value="hi">हिन्दी (Devanagari)</option>
                          <option value="hinglish">Hinglish (Roman Hindi)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-slate-300 mb-1 font-semibold">Extra Custom Prompt (Optional)</label>
                        <input
                          type="text"
                          value={customPrompt}
                          onChange={(e) => setCustomPrompt(e.target.value)}
                          placeholder="e.g., Mention I like traveling"
                          className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 text-white rounded-lg text-xs placeholder:text-slate-500"
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={generateAIBio}
                      disabled={isGeneratingBio}
                      className="w-full py-2.5 bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 disabled:from-slate-700 disabled:to-slate-700 rounded-xl font-bold text-xs sm:text-sm text-white flex items-center justify-center space-x-1.5 cursor-pointer shadow-md transition-all"
                    >
                      {isGeneratingBio ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Generating beautiful description...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 text-amber-200 fill-amber-200" />
                          <span>Generate description with Gemini AI</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-2 pt-4 text-left">
                  <label className="text-xs sm:text-sm font-bold text-slate-700">
                    {isMatrimonial ? 'Expectations / About Me Text' : 'Summary / Objective Text'}
                  </label>
                  <textarea
                    value={isMatrimonial ? (currentBiodata.expectations?.partnerExpectationsText || '') : (currentBiodata.resume?.objective || '')}
                    onChange={(e) => updateField(isMatrimonial ? 'expectations' : 'resume', isMatrimonial ? 'partnerExpectationsText' : 'objective', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-100 rounded-xl text-sm leading-relaxed outline-none focus:ring-1 focus:ring-rose-300"
                    rows={6}
                    placeholder={
                      isMatrimonial 
                        ? 'Write a short intro about yourself and your expectations of a future partner here...' 
                        : 'Write your career objective or executive summary here...'
                    }
                  />
                </div>
              </div>

              {/* Bottom Nav */}
              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setCurrentStep(isMatrimonial ? 2 : 1)}
                  className="px-6 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold rounded-xl text-xs sm:text-sm cursor-pointer transition-all"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleSaveAndPreview}
                  className="px-6 py-2.5 bg-[#D05A20] hover:bg-[#b04a18] text-white font-bold rounded-xl text-xs sm:text-sm cursor-pointer shadow-md flex items-center space-x-1 transition-all"
                >
                  <Eye className="h-4 w-4" />
                  <span>Finish & Preview</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: LIVE REAL-TIME PREVIEW PANEL (lg:col-span-5) */}
        <div className="lg:col-span-5 sticky top-24 space-y-4 hidden lg:block">
          <div className="flex justify-between items-center px-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Real-time Live Preview</span>
            <span className="flex items-center space-x-1 text-[10px] text-emerald-500 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
              <span>Live Synced</span>
            </span>
          </div>

          {/* Miniature Biodata Representation Card */}
          <div className="bg-white rounded-3xl border border-gray-100 p-2 shadow-lg max-h-[750px] overflow-y-auto">
            {/* The actual formatted template viewport mockup */}
            <div 
              className={`p-6 border-4 border-double rounded-2xl relative select-none ${currentBiodata.design.fontFamily}`}
              style={{ 
                borderColor: currentBiodata.design.themeColor,
                backgroundColor: '#FFFDF9' // subtle offwhite parchment color
              }}
            >
              {/* Corner floral ornaments mock if borderStyle is royal or floral */}
              {(currentBiodata.design.borderStyle === 'royal' || currentBiodata.design.borderStyle === 'floral') && (
                <>
                  <span className="absolute top-2 left-2 text-xs" style={{ color: currentBiodata.design.themeColor }}>❈</span>
                  <span className="absolute top-2 right-2 text-xs" style={{ color: currentBiodata.design.themeColor }}>❈</span>
                  <span className="absolute bottom-2 left-2 text-xs" style={{ color: currentBiodata.design.themeColor }}>❈</span>
                  <span className="absolute bottom-2 right-2 text-xs" style={{ color: currentBiodata.design.themeColor }}>❈</span>
                </>
              )}

              {/* Symbol */}
              {isMatrimonial && (
                <div className="flex flex-col items-center space-y-1 mb-3">
                  <RenderSymbol symbol={currentBiodata.design.headerSymbol} color={currentBiodata.design.themeColor} size={36} />
                  {currentBiodata.design.headerText && (
                    <span className="text-xs font-semibold tracking-wider" style={{ color: currentBiodata.design.themeColor }}>
                      {currentBiodata.design.headerText}
                    </span>
                  )}
                </div>
              )}

              <div className="text-center mb-4 pb-2 border-b" style={{ borderColor: currentBiodata.design.themeColor + '30' }}>
                <h1 className="text-lg font-bold" style={{ color: currentBiodata.design.themeColor }}>
                  {isMatrimonial ? 'MATRIMONIAL BIODATA' : 'CURRICULUM VITAE'}
                </h1>
              </div>

              {/* Main Content Fields Mock */}
              <div className="space-y-4 text-xs text-left">
                {/* Photo frame mockup if photo is present */}
                {currentBiodata.design.photoUrl && (
                  <div className="flex justify-center mb-3">
                    <img 
                      src={currentBiodata.design.photoUrl} 
                      alt="Profile Portrait" 
                      className="w-24 h-24 object-cover rounded-lg border-2" 
                      style={{ borderColor: currentBiodata.design.themeColor }}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                {/* Personal Section */}
                <div className="space-y-1.5">
                  <h4 className="font-bold border-b text-[10px] uppercase tracking-wide" style={{ color: currentBiodata.design.themeColor }}>
                    Personal Information
                  </h4>
                  <div className="grid grid-cols-12 gap-y-1 text-[10px]">
                    <span className="col-span-5 text-gray-400 font-semibold">Full Name:</span>
                    <span className="col-span-7 font-bold text-slate-800">{currentBiodata.personal.fullName || '—'}</span>
                    
                    <span className="col-span-5 text-gray-400 font-semibold">Date of Birth:</span>
                    <span className="col-span-7 text-slate-700">{currentBiodata.personal.dob ? new Date(currentBiodata.personal.dob).toLocaleDateString() : '—'}</span>
                    
                    {isMatrimonial && (
                      <>
                        <span className="col-span-5 text-gray-400 font-semibold">Birth Time/Place:</span>
                        <span className="col-span-7 text-slate-700">
                          {currentBiodata.personal.tob || '—'} / {currentBiodata.personal.pob || '—'}
                        </span>

                        <span className="col-span-5 text-gray-400 font-semibold">Height / Complexion:</span>
                        <span className="col-span-7 text-slate-700">
                          {currentBiodata.personal.height || '—'} / {currentBiodata.personal.complexion || '—'}
                        </span>
                      </>
                    )}

                    <span className="col-span-5 text-gray-400 font-semibold">Mother Tongue:</span>
                    <span className="col-span-7 text-slate-700">{currentBiodata.personal.motherTongue || '—'}</span>
                  </div>
                </div>

                {/* Horoscope Section (Matrimonial only) */}
                {isMatrimonial && currentBiodata.astro && (
                  <div className="space-y-1.5">
                    <h4 className="font-bold border-b text-[10px] uppercase tracking-wide" style={{ color: currentBiodata.design.themeColor }}>
                      Horoscope / Astro Details
                    </h4>
                    <div className="grid grid-cols-12 gap-y-1 text-[10px]">
                      <span className="col-span-5 text-gray-400 font-semibold">Rashi / Nakshatra:</span>
                      <span className="col-span-7 text-slate-700">{currentBiodata.astro.rashi || '—'} / {currentBiodata.astro.nakshatra || '—'}</span>
                      
                      <span className="col-span-5 text-gray-400 font-semibold">Gotra:</span>
                      <span className="col-span-7 text-slate-700">{currentBiodata.astro.gotra || '—'}</span>

                      <span className="col-span-5 text-gray-400 font-semibold">Manglik Status:</span>
                      <span className="col-span-7 text-slate-700 font-bold">{currentBiodata.astro.manglik || '—'}</span>
                    </div>
                  </div>
                )}

                {/* Professional Section */}
                <div className="space-y-1.5">
                  <h4 className="font-bold border-b text-[10px] uppercase tracking-wide" style={{ color: currentBiodata.design.themeColor }}>
                    Education & Profession
                  </h4>
                  <div className="grid grid-cols-12 gap-y-1 text-[10px]">
                    <span className="col-span-5 text-gray-400 font-semibold">Qualification:</span>
                    <span className="col-span-7 text-slate-700">{currentBiodata.educationAndCareer.qualification || '—'}</span>
                    
                    <span className="col-span-5 text-gray-400 font-semibold">Occupation / Org:</span>
                    <span className="col-span-7 text-slate-700 font-bold">{currentBiodata.educationAndCareer.occupation || '—'}</span>

                    {isMatrimonial && (
                      <>
                        <span className="col-span-5 text-gray-400 font-semibold">Annual Income:</span>
                        <span className="col-span-7 text-slate-700">{currentBiodata.educationAndCareer.annualIncome || '—'}</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Family Details (Matrimonial only) */}
                {isMatrimonial && currentBiodata.family && (
                  <div className="space-y-1.5">
                    <h4 className="font-bold border-b text-[10px] uppercase tracking-wide" style={{ color: currentBiodata.design.themeColor }}>
                      Family Background
                    </h4>
                    <div className="grid grid-cols-12 gap-y-1 text-[10px]">
                      <span className="col-span-5 text-gray-400 font-semibold">Father\'s Name/Occ:</span>
                      <span className="col-span-7 text-slate-700">{currentBiodata.family.fathersName || '—'} ({currentBiodata.family.fathersOccupation || '—'})</span>
                      
                      <span className="col-span-5 text-gray-400 font-semibold">Mother\'s Name/Occ:</span>
                      <span className="col-span-7 text-slate-700">{currentBiodata.family.mothersName || '—'} ({currentBiodata.family.mothersOccupation || '—'})</span>

                      <span className="col-span-5 text-gray-400 font-semibold">Siblings Info:</span>
                      <span className="col-span-7 text-slate-700">{currentBiodata.family.brothersDetails || 'None'}</span>
                    </div>
                  </div>
                )}

                {/* About me expectations text */}
                <div className="space-y-1">
                  <h4 className="font-bold border-b text-[10px] uppercase tracking-wide" style={{ color: currentBiodata.design.themeColor }}>
                    {isMatrimonial ? 'Partner Expectations & About Me' : 'Objective & Core Summary'}
                  </h4>
                  <p className="text-[9px] text-gray-600 leading-relaxed italic line-clamp-4">
                    {isMatrimonial 
                      ? (currentBiodata.expectations?.partnerExpectationsText || 'About me details and future expectations of a partner not written yet.') 
                      : (currentBiodata.resume?.objective || 'Professional resume career objectives not written yet.')
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
