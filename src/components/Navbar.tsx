import React, { useState } from 'react';
import { ViewType, UserProfile } from '../types';
import { Heart, FileText, Menu, X, LayoutDashboard, User, LogOut, Info, Mail, LogIn, Award, Shield, Globe } from 'lucide-react';
import { translations, LanguageType } from '../localization';

interface NavbarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  currentUser: UserProfile | null;
  handleLogout: () => void;
  language: LanguageType;
  setLanguage: (lang: LanguageType) => void;
  bypassEmails: string[];
  isPro: boolean;
  onPayClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  currentView, 
  setView, 
  currentUser, 
  handleLogout,
  language,
  setLanguage,
  bypassEmails,
  isPro,
  onPayClick
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const t = translations[language];

  // Check if current user is an admin / whitelisted bypass manager
  const isAdmin = currentUser && (
    currentUser.email?.toLowerCase() === 'newmukeshmobile@gmail.com' ||
    currentUser.email?.toLowerCase() === 'admin@freebiodatamaker.com' ||
    bypassEmails.map(e => e.toLowerCase()).includes(currentUser.email?.toLowerCase() || '')
  );

  const navItems = [
    { view: 'home' as ViewType, label: t.home, icon: Heart },
    { view: 'templates' as ViewType, label: t.templates, icon: Award },
    { view: 'create' as ViewType, label: t.createBiodata, icon: FileText },
    ...(currentUser ? [{ view: 'dashboard' as ViewType, label: t.myDashboard, icon: LayoutDashboard }] : []),
    ...(isAdmin ? [{ view: 'admin' as ViewType, label: 'Admin Panel', icon: Shield }] : []),
    { view: 'about' as ViewType, label: t.aboutUs, icon: Info },
    { view: 'contact' as ViewType, label: t.contact, icon: Mail },
  ];

  const handleNavClick = (view: ViewType) => {
    setView(view);
    setIsOpen(false);
  };

  const toggleLanguage = () => {
    const nextLang: LanguageType = language === 'en' ? 'hi' : 'en';
    setLanguage(nextLang);
    localStorage.setItem('fbm_language', nextLang);
  };

  return (
    <nav className="bg-white border-b border-rose-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-tr from-rose-500 to-amber-500 p-2 rounded-xl text-white shadow-md shadow-rose-100">
                <Heart className="h-6 w-6 animate-pulse" />
              </div>
              <span className="font-serif text-xl sm:text-2xl font-bold bg-gradient-to-r from-rose-700 to-amber-700 bg-clip-text text-transparent">
                {t.appName}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 sm:space-x-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.view}
                  onClick={() => handleNavClick(item.view)}
                  className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-rose-50 to-amber-50 text-rose-700 border-b-2 border-rose-500 font-semibold'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-rose-600'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Language Switcher Button */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-xl border border-rose-100 hover:border-rose-300 text-rose-700 bg-rose-50/40 hover:bg-rose-50 font-bold text-xs transition-colors cursor-pointer"
              title="Switch Language / भाषा बदलें"
            >
              <Globe className="h-3.5 w-3.5 text-rose-500 animate-spin-slow" />
              <span>{language === 'en' ? 'हिन्दी' : 'English'}</span>
            </button>

            {/* Payment Option / Pro Status */}
            <button
              onClick={onPayClick}
              className={`flex items-center space-x-1 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                isPro 
                  ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                  : 'bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 hover:scale-105 text-white shadow-md shadow-rose-100'
              }`}
              title={isPro ? "Lifetime Pro is active" : "View payment options to upgrade"}
            >
              <Award className="h-4 w-4 text-amber-500 fill-amber-200 animate-pulse" />
              <span>
                {isPro 
                  ? (language === 'en' ? 'Lifetime Pro Active' : 'लाइफटाइम प्रो सक्रिय') 
                  : (language === 'en' ? 'Payment Option (₹99)' : 'भुगतान विकल्प (₹99)')}
              </span>
            </button>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-1.5 pl-3 border-l border-gray-100">
              {currentUser ? (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleNavClick('profile')}
                    className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      currentView === 'profile'
                        ? 'text-rose-700 font-bold bg-rose-50'
                        : 'text-gray-600 hover:text-rose-600 hover:bg-gray-50'
                    }`}
                  >
                    <User className="h-3.5 w-3.5 text-rose-500" />
                    <span className="max-w-[80px] truncate">{currentUser.displayName || 'Profile'}</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span className="hidden lg:inline">{t.logout}</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handleNavClick('login')}
                  className="flex items-center space-x-1 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium text-white bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 transition-all shadow-md shadow-rose-100 cursor-pointer"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span>{t.loginRegister}</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center space-x-2 md:hidden">
            {/* Language Switcher Pill for Mobile */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 px-2 py-1 rounded-lg border border-rose-100 text-rose-700 bg-rose-50 text-[10px] font-bold cursor-pointer"
            >
              <Globe className="h-3 w-3 text-rose-500" />
              <span>{language === 'en' ? 'हिन्दी' : 'EN'}</span>
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-1.5 rounded-xl text-gray-500 hover:text-rose-600 hover:bg-rose-50 focus:outline-none"
            >
              {isOpen ? <X className="h-5.5 w-5.5" /> : <Menu className="h-5.5 w-5.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-rose-50 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-left">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.view}
                  onClick={() => handleNavClick(item.view)}
                  className={`flex items-center space-x-3 w-full px-4 py-3 rounded-xl text-base font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-rose-50 text-rose-700 font-bold border-l-4 border-rose-500'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-rose-600'
                  }`}
                >
                  <Icon className="h-5 w-5 text-rose-500" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Mobile Payment Option */}
            <div className="px-2 pt-2 pb-1">
              <button
                onClick={() => {
                  onPayClick();
                  setIsOpen(false);
                }}
                className={`flex items-center justify-between w-full px-4 py-3 rounded-xl font-bold transition-all cursor-pointer ${
                  isPro 
                    ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                    : 'bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 text-white shadow-md'
                }`}
              >
                <span className="flex items-center space-x-2.5">
                  <Award className="h-5 w-5 text-amber-300 fill-amber-100" />
                  <span>
                    {isPro 
                      ? (language === 'en' ? 'Lifetime Pro Active' : 'लाइफटाइम प्रो सक्रिय') 
                      : (language === 'en' ? 'Payment Option (₹99)' : 'भुगतान विकल्प (₹99)')}
                  </span>
                </span>
                <span className="text-xs bg-black/15 px-2 py-0.5 rounded-md font-semibold">
                  {isPro ? 'Active' : (language === 'en' ? 'Pay' : 'पे')}
                </span>
              </button>
            </div>

            <div className="pt-4 pb-2 border-t border-gray-100 px-4">
              {currentUser ? (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-gray-700 py-1 font-medium">
                    <User className="h-5 w-5 text-rose-500" />
                    <span className="truncate">{currentUser.displayName || currentUser.email}</span>
                  </div>
                  <button
                    onClick={() => handleNavClick('profile')}
                    className="flex items-center space-x-3 w-full py-2.5 text-gray-600 hover:text-rose-600 text-sm font-medium cursor-pointer"
                  >
                    <User className="h-4 w-4" />
                    <span>{t.myProfile}</span>
                  </button>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsOpen(false);
                    }}
                    className="flex items-center space-x-3 w-full py-2.5 text-red-500 hover:text-red-700 text-sm font-medium cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>{t.logout}</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handleNavClick('login')}
                  className="flex items-center justify-center space-x-2 w-full px-4 py-3 rounded-xl text-base font-medium text-white bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 transition-all cursor-pointer"
                >
                  <LogIn className="h-5 w-5" />
                  <span>{t.loginRegister}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
