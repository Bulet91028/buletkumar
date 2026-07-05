import React from 'react';
import { ViewType } from '../types';
import { Heart, Shield, Landmark, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  setView: (view: ViewType) => void;
}

export const Footer: React.FC<FooterProps> = ({ setView }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setView('home')}>
              <div className="bg-rose-600 p-2 rounded-xl text-white">
                <Heart className="h-5 w-5" />
              </div>
              <span className="font-serif text-lg font-bold text-white">
                FreeBiodataMaker
              </span>
            </div>
            <p className="text-sm text-slate-400">
              India's premium and completely free matrimonial and resume biodata builder. Create, customize, and download high-quality designs in minutes.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => setView('templates')} className="hover:text-rose-400 transition-colors cursor-pointer">
                  Browse Templates
                </button>
              </li>
              <li>
                <button onClick={() => setView('create')} className="hover:text-rose-400 transition-colors cursor-pointer">
                  Create Biodata
                </button>
              </li>
              <li>
                <button onClick={() => setView('about')} className="hover:text-rose-400 transition-colors cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => setView('contact')} className="hover:text-rose-400 transition-colors cursor-pointer">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Guidelines / Help */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Guidelines & Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => setView('privacy')} className="hover:text-rose-400 transition-colors cursor-pointer flex items-center space-x-1.5">
                  <Shield className="h-3.5 w-3.5 text-rose-500" />
                  <span>Privacy Policy</span>
                </button>
              </li>
              <li>
                <button onClick={() => setView('terms')} className="hover:text-rose-400 transition-colors cursor-pointer flex items-center space-x-1.5">
                  <Landmark className="h-3.5 w-3.5 text-rose-500" />
                  <span>Terms & Conditions</span>
                </button>
              </li>
              <li>
                <span className="text-slate-400">100% Secure & Ads Free</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Get In Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Mail className="h-4 w-4 text-rose-500 mt-0.5" />
                <span className="text-slate-400">support@freebiodatamaker.com</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-rose-500 mt-0.5" />
                <span className="text-slate-400">
                  Tech Park Hub, Sector 62, Noida, UP - 201301, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p>© {currentYear} FreeBiodataMaker. All rights reserved.</p>
          <p className="flex items-center space-x-1 justify-center">
            <span>Made with</span>
            <Heart className="h-3 w-3 text-rose-500 fill-rose-500 animate-pulse" />
            <span>in India for the World</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
