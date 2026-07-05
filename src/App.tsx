import React, { useState, useEffect } from 'react';
import { ViewType, BiodataData, UserProfile } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { TemplatesView } from './components/TemplatesView';
import { DashboardView } from './components/DashboardView';
import { CreateEditView } from './components/CreateEditView';
import { PreviewView } from './components/PreviewView';
import { AboutContactViews } from './components/AboutContactViews';
import { AuthView } from './components/AuthView';
import { AdminPanel } from './components/AdminPanel';
import { PaymentGateModal } from './components/PaymentGateModal';
import { LanguageType } from './localization';
import { createNewBiodata, getSampleBiodata } from './utils';

export default function App() {
  const [currentView, setView] = useState<ViewType>('home');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [savedBiodatas, setSavedBiodatas] = useState<BiodataData[]>([]);
  const [currentBiodata, setCurrentBiodata] = useState<BiodataData | null>(null);
  const [createType, setCreateType] = useState<'matrimonial' | 'resume'>('matrimonial');
  const [selectedTemplate, setSelectedTemplate] = useState<string>('shree-ganesha');

  // Shared digital biodata states
  const [sharedBiodataId, setSharedBiodataId] = useState<string | null>(null);
  const [isSharedOnlyMode, setIsSharedOnlyMode] = useState<boolean>(false);

  // Multi-lingual translation states
  const [language, setLanguage] = useState<LanguageType>(() => {
    const cached = localStorage.getItem('fbm_language');
    return (cached === 'hi' || cached === 'en') ? cached : 'en';
  });

  // Paywall & Whitelist Controls states
  const [bypassEmails, setBypassEmails] = useState<string[]>([]);
  const [globalPaywallEnabled, setGlobalPaywallEnabled] = useState(true);
  const [isPro, setIsPro] = useState<boolean>(() => {
    return localStorage.getItem('fbm_is_pro_user') === 'true';
  });
  const [payModalOpen, setPayModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<{ type: 'create' | 'duplicate' | 'sample'; payload: any } | null>(null);
  const [paymentSuccessCallback, setPaymentSuccessCallback] = useState<(() => void) | null>(null);

  // Load user profile and saved biodatas on mount
  useEffect(() => {
    const cachedUser = localStorage.getItem('fbm_user_profile');
    if (cachedUser) {
      try {
        setCurrentUser(JSON.parse(cachedUser));
      } catch (e) {
        console.error(e);
      }
    }

    const cachedBios = localStorage.getItem('fbm_saved_biodatas');
    if (cachedBios) {
      try {
        setSavedBiodatas(JSON.parse(cachedBios));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Check for shared URL parameters on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shareId = params.get('shareId');
    const dataParam = params.get('data');

    if (shareId) {
      setSharedBiodataId(shareId);
      setIsSharedOnlyMode(true);
      setView('preview');

      if (shareId === 'fallback' && dataParam) {
        try {
          const decoded = JSON.parse(decodeURIComponent(escape(atob(dataParam))));
          setCurrentBiodata(decoded);
        } catch (e) {
          console.error('Error decoding fallback shared biodata:', e);
          alert('Failed to decode the shared biodata.');
          setView('home');
          setIsSharedOnlyMode(false);
        }
      } else {
        fetch(`/api/share-biodata/${shareId}`)
          .then((res) => res.json())
          .then((data) => {
            if (data.success && data.biodata) {
              setCurrentBiodata(data.biodata);
            } else if (dataParam) {
              try {
                const decoded = JSON.parse(decodeURIComponent(escape(atob(dataParam))));
                setCurrentBiodata(decoded);
              } catch (e) {
                alert('Failed to load the shared biodata.');
                setView('home');
                setIsSharedOnlyMode(false);
              }
            } else {
              alert('Failed to load the shared biodata. It may have expired or is incorrect.');
              setView('home');
              setIsSharedOnlyMode(false);
            }
          })
          .catch((err) => {
            console.error('Error fetching shared biodata:', err);
            if (dataParam) {
              try {
                const decoded = JSON.parse(decodeURIComponent(escape(atob(dataParam))));
                setCurrentBiodata(decoded);
                return;
              } catch (e) {}
            }
            alert('Network error loading shared biodata.');
            setView('home');
            setIsSharedOnlyMode(false);
          });
      }
    }
  }, []);

  const handleImportShared = () => {
    if (!currentBiodata) return;
    const imported: BiodataData = {
      ...JSON.parse(JSON.stringify(currentBiodata)),
      id: Math.random().toString(36).substring(2, 9),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const exists = savedBiodatas.some(
      (b) => b.personal.fullName === imported.personal.fullName && b.type === imported.type
    );
    if (!exists) {
      const updatedList = [imported, ...savedBiodatas];
      saveAllBiosToStorage(updatedList);
    }

    setIsSharedOnlyMode(false);
    setSharedBiodataId(null);
    setCurrentBiodata(imported);
    setView('edit');
  };

  // Fetch updated settings whenever view changes or on mount
  useEffect(() => {
    fetch('/api/payment-settings')
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          setBypassEmails(data.bypassEmails || []);
          setGlobalPaywallEnabled(data.globalPaymentWallEnabled ?? true);
        }
      })
      .catch((err) => console.error('Error fetching settings:', err));
  }, [currentView]);

  // Evaluate if paywall applies to the current user
  const isPaymentRequired = () => {
    if (!globalPaywallEnabled) return false;
    if (isPro) return false;

    // Check whitelisted / bypassed Gmail IDs (case insensitive)
    if (currentUser?.email) {
      const email = currentUser.email.toLowerCase().trim();
      const isAdminEmail = email === 'newmukeshmobile@gmail.com' || email === 'admin@freebiodatamaker.com';
      const isWhitelisted = bypassEmails.map((e) => e.toLowerCase().trim()).includes(email);
      if (isAdminEmail || isWhitelisted) {
        return false;
      }
    }

    // Dual-Path Logic: 1st profile creation/download is completely Free
    if (savedBiodatas.length <= 1) {
      return false;
    }

    return true;
  };

  const triggerPayment = (onSuccess: () => void) => {
    if (isPaymentRequired()) {
      setPaymentSuccessCallback(() => onSuccess);
      setPayModalOpen(true);
    } else {
      onSuccess();
    }
  };

  // Intercept view navigation for paywall checks
  const navigateToView = (newView: ViewType) => {
    setView(newView);
  };

  // Save biodatas to localStorage whenever they change
  const saveAllBiosToStorage = (bios: BiodataData[]) => {
    setSavedBiodatas(bios);
    localStorage.setItem('fbm_saved_biodatas', JSON.stringify(bios));
  };

  const handleLoginSuccess = (profile: UserProfile) => {
    setCurrentUser(profile);
    localStorage.setItem('fbm_user_profile', JSON.stringify(profile));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('fbm_user_profile');
    setView('home');
  };

  // Create biodata
  useEffect(() => {
    if (currentView === 'create') {
      const freshBio = createNewBiodata(createType);
      // pre-select selectedTemplate style configuration
      freshBio.templateId = selectedTemplate;
      
      // customize based on matrimonial or resume
      if (createType === 'resume') {
        freshBio.design.headerSymbol = 'none';
        freshBio.design.borderStyle = 'minimal';
        freshBio.design.themeColor = '#1e293b'; // Slate 800
      } else {
        freshBio.design.headerSymbol = 'ganesha';
        freshBio.design.borderStyle = 'royal';
        freshBio.design.themeColor = '#800000'; // Maroon
      }

      setCurrentBiodata(freshBio);
      setView('edit');
    }
  }, [currentView, createType, selectedTemplate]);

  // Save current active biodata draft
  const handleSaveDraft = () => {
    if (!currentBiodata) return;

    const existingIndex = savedBiodatas.findIndex(b => b.id === currentBiodata.id);
    const updatedBio = {
      ...currentBiodata,
      updatedAt: new Date().toISOString()
    };

    let updatedList = [...savedBiodatas];
    if (existingIndex >= 0) {
      updatedList[existingIndex] = updatedBio;
    } else {
      updatedList.unshift(updatedBio);
    }

    saveAllBiosToStorage(updatedList);
    setCurrentBiodata(updatedBio);
  };

  // Duplicate a biodata profile with Paywall Interception
  const handleDuplicateBiodata = (id: string) => {
    const target = savedBiodatas.find(b => b.id === id);
    if (!target) return;

    const cloned: BiodataData = {
      ...JSON.parse(JSON.stringify(target)), // deep clone
      id: Math.random().toString(36).substring(2, 9),
      title: `${target.title} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updatedList = [cloned, ...savedBiodatas];
    saveAllBiosToStorage(updatedList);
  };

  // Delete profile
  const handleDeleteBiodata = (id: string) => {
    if (window.confirm('Are you absolutely sure you want to delete this profile? This action is irreversible.')) {
      const updatedList = savedBiodatas.filter(b => b.id !== id);
      saveAllBiosToStorage(updatedList);
    }
  };

  // Load custom detailed sample template profile with Paywall Interception
  const handleLoadSampleBiodata = (type: 'matrimonial' | 'resume') => {
    const sample = getSampleBiodata(type);
    const updatedList = [sample, ...savedBiodatas];
    saveAllBiosToStorage(updatedList);
  };

  // Callback when a simulated purchase succeeds
  const handlePaymentSuccess = () => {
    setIsPro(true);
    localStorage.setItem('fbm_is_pro_user', 'true');

    // Run the pending callback (e.g. download PDF or WhatsApp share)
    if (paymentSuccessCallback) {
      paymentSuccessCallback();
      setPaymentSuccessCallback(null);
    }

    // Run the action that triggered the paywall
    if (pendingAction) {
      if (pendingAction.type === 'create') {
        setCreateType(pendingAction.payload);
        setView('create');
      } else if (pendingAction.type === 'duplicate') {
        const targetId = pendingAction.payload;
        const target = savedBiodatas.find((b) => b.id === targetId);
        if (target) {
          const cloned: BiodataData = {
            ...JSON.parse(JSON.stringify(target)),
            id: Math.random().toString(36).substring(2, 9),
            title: `${target.title} (Copy)`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          saveAllBiosToStorage([cloned, ...savedBiodatas]);
        }
      } else if (pendingAction.type === 'sample') {
        const sampleType = pendingAction.payload;
        const sample = getSampleBiodata(sampleType);
        saveAllBiosToStorage([sample, ...savedBiodatas]);
      }
      setPendingAction(null);
    }
  };

  // Main Switch View Router
  const renderMainContent = () => {
    switch (currentView) {
      case 'home':
        return (
          <HomeView 
            setView={navigateToView} 
            setCreateType={setCreateType} 
          />
        );
      case 'templates':
        return (
          <TemplatesView 
            setView={navigateToView} 
            setCreateType={setCreateType} 
            setSelectedTemplate={setSelectedTemplate} 
          />
        );
      case 'dashboard':
        return (
          <DashboardView 
            setView={navigateToView}
            savedBiodatas={savedBiodatas}
            currentUser={currentUser}
            setCurrentBiodata={setCurrentBiodata}
            duplicateBiodata={handleDuplicateBiodata}
            deleteBiodata={handleDeleteBiodata}
            loadSampleBiodata={handleLoadSampleBiodata}
          />
        );
      case 'create':
        return (
          <div className="flex items-center justify-center py-20">
            <span className="font-semibold text-slate-500 text-sm">Initializing new template canvas...</span>
          </div>
        );
      case 'edit':
        if (!currentBiodata) {
          setView('dashboard');
          return null;
        }
        return (
          <CreateEditView 
            setView={navigateToView}
            currentBiodata={currentBiodata}
            onChangeBiodata={setCurrentBiodata}
            saveBiodata={handleSaveDraft}
            language={language}
            setLanguage={setLanguage}
          />
        );
      case 'preview':
        if (!currentBiodata) {
          setView('dashboard');
          return null;
        }
        return (
          <PreviewView 
            setView={navigateToView}
            currentBiodata={currentBiodata}
            language={language}
            isSharedOnlyMode={isSharedOnlyMode}
            onImportShared={handleImportShared}
            onExitShared={() => { setView('home'); setIsSharedOnlyMode(false); setSharedBiodataId(null); }}
            triggerPayment={triggerPayment}
            isPaymentRequired={isPaymentRequired()}
          />
        );
      case 'admin':
        return (
          <AdminPanel 
            setView={navigateToView}
            currentUser={currentUser}
          />
        );
      case 'about':
      case 'contact':
      case 'privacy':
      case 'terms':
        return (
          <AboutContactViews 
            view={currentView as any} 
            setView={navigateToView} 
          />
        );
      case 'login':
        return (
          <AuthView 
            setView={navigateToView} 
            onLoginSuccess={handleLoginSuccess} 
          />
        );
      case 'profile': {
        const email = currentUser?.email?.toLowerCase().trim() || '';
        const isVip = email === 'newmukeshmobile@gmail.com' || email === 'admin@freebiodatamaker.com' || bypassEmails.map((e) => e.toLowerCase().trim()).includes(email);
        const hasProStatus = isPro || isVip;

        return (
          <div className="max-w-md mx-auto bg-white border border-gray-100 rounded-3xl p-8 text-left space-y-6 shadow-sm">
            <div className="text-center space-y-2 border-b border-gray-50 pb-6">
              <div className="bg-rose-100 text-rose-600 font-bold text-2xl w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                {currentUser?.displayName ? currentUser.displayName[0].toUpperCase() : 'U'}
              </div>
              <h2 className="font-serif font-bold text-xl text-slate-800">{currentUser?.displayName || 'User Profile'}</h2>
              <p className="text-gray-400 text-xs">Registered Member since 2026</p>
            </div>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400 font-semibold">User ID:</span>
                <span className="font-mono text-slate-700 font-bold">{currentUser?.uid}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 font-semibold">Email:</span>
                <span className="text-slate-700 font-semibold">{currentUser?.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 font-semibold">Account Type:</span>
                <span className={`px-2 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                  hasProStatus ? 'bg-amber-100 text-amber-800' : 'bg-rose-50 text-rose-700'
                }`}>
                  {hasProStatus ? 'Lifetime Pro VIP' : 'Free Tier Member'}
                </span>
              </div>
            </div>

            {!hasProStatus && (
              <div className="bg-amber-50 border border-amber-150 rounded-2xl p-4 space-y-3">
                <p className="text-xs text-amber-800 leading-relaxed font-medium">
                  {language === 'en' 
                    ? "Unlock lifetime unlimited downloads, print premium traditional styles, and use native language writing."
                    : "लाइफटाइम असीमित डाउनलोड, प्रीमियम पारंपरिक डिज़ाइन्स और अपनी भाषा में लिखने की सुविधा अनलॉक करें।"}
                </p>
                <button
                  onClick={() => setPayModalOpen(true)}
                  className="w-full py-2 bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md hover:scale-[1.02] transition-all cursor-pointer"
                >
                  {language === 'en' ? 'Pay & Upgrade (₹99)' : 'भुगतान और अपग्रेड (₹99)'}
                </button>
              </div>
            )}

            <button
              onClick={() => setView('dashboard')}
              className="w-full py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs sm:text-sm hover:bg-slate-800 cursor-pointer"
            >
              Go to My Dashboard
            </button>
          </div>
        );
      }
      default:
        return <HomeView setView={navigateToView} setCreateType={setCreateType} />;
    }
  };

  const email = currentUser?.email?.toLowerCase().trim() || '';
  const isUserBypassed = email === 'newmukeshmobile@gmail.com' || email === 'admin@freebiodatamaker.com' || bypassEmails.map((e) => e.toLowerCase().trim()).includes(email);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50/30 text-slate-700 selection:bg-rose-100 selection:text-rose-900">
      <Navbar 
        currentView={currentView} 
        setView={navigateToView} 
        currentUser={currentUser} 
        handleLogout={handleLogout} 
        language={language}
        setLanguage={setLanguage}
        bypassEmails={bypassEmails}
        isPro={isPro}
        onPayClick={() => setPayModalOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow w-full">
        {renderMainContent()}
      </main>

      <Footer setView={navigateToView} />

      {/* Shared Persistent Payment Modal Trigger */}
      <PaymentGateModal
        isOpen={payModalOpen}
        onClose={() => {
          setPayModalOpen(false);
          setPendingAction(null);
        }}
        onPaymentSuccess={handlePaymentSuccess}
        userEmail={currentUser?.email || undefined}
        isBypassed={isUserBypassed}
      />
    </div>
  );
}
