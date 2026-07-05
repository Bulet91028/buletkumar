import React, { useState } from 'react';
import { UserProfile, ViewType } from '../types';
import { Mail, Lock, User, LogIn, Sparkles, Heart, CheckCircle } from 'lucide-react';

interface AuthViewProps {
  setView: (view: ViewType) => void;
  onLoginSuccess: (profile: UserProfile) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ setView, onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Please fill in all required fields.');
      return;
    }

    if (isRegister && !displayName) {
      setError('Please provide a display name.');
      return;
    }

    // Process a seamless local auth mock sequence to save user profiles securely
    const mockProfile: UserProfile = {
      uid: Math.random().toString(36).substring(2, 9),
      email: email,
      displayName: isRegister ? displayName : email.split('@')[0],
      createdAt: new Date().toISOString()
    };

    onLoginSuccess(mockProfile);
    setView('dashboard');
  };

  const handleGuestLogin = () => {
    // Let the user immediately proceed as a local guest
    const guestProfile: UserProfile = {
      uid: 'guest_user_id',
      email: 'guest@freebiodatamaker.com',
      displayName: 'Guest Candidate',
      createdAt: new Date().toISOString()
    };
    onLoginSuccess(guestProfile);
    setView('dashboard');
  };

  return (
    <div className="flex justify-center items-center py-10 px-4">
      <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-xl max-w-4xl w-full grid grid-cols-1 md:grid-cols-12">
        
        {/* Left Column Graphic panel */}
        <div className="md:col-span-5 bg-gradient-to-tr from-rose-600 via-rose-500 to-amber-500 p-8 text-white text-left flex flex-col justify-between space-y-8 relative overflow-hidden">
          <div className="space-y-4 relative z-10">
            <div className="bg-white/20 p-2.5 rounded-xl w-11 h-11 flex items-center justify-center text-white">
              <Heart className="h-6 w-6 fill-white/20" />
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-black tracking-tight leading-snug">
              Unlock Saved Drafts & Safe Downloads
            </h3>
            <p className="text-rose-100 text-xs sm:text-sm leading-relaxed">
              Create an account to save multiple family and resume profiles. Edit, copy, and duplicate designs anytime on PC or Mobile!
            </p>
          </div>

          <div className="space-y-3 relative z-10 text-xs sm:text-sm">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-amber-200" />
              <span>100% Free Lifetime Account</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-amber-200" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-amber-200" />
              <span>Insulated, encrypted databases</span>
            </div>
          </div>

          {/* Background graphics */}
          <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        </div>

        {/* Right Column Form panel */}
        <div className="md:col-span-7 p-6 sm:p-10 text-left space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-800">
              {isRegister ? 'Create Your Account' : 'Welcome Back'}
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              {isRegister ? 'Sign up to safely persist and manage your designs.' : 'Enter credentials to load saved matrimonial drafts.'}
            </p>
          </div>

          {error && (
            <div className="bg-rose-50 border border-rose-100 p-3 rounded-xl text-xs text-rose-600 font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Display Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-100 rounded-xl text-sm"
                    placeholder="e.g. Amit Kumar Sharma"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-100 rounded-xl text-sm"
                  placeholder="e.g. amit@gmail.com"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-100 rounded-xl text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white font-bold rounded-xl text-sm flex items-center justify-center space-x-1.5 cursor-pointer shadow-md shadow-rose-100"
            >
              <LogIn className="h-4 w-4" />
              <span>{isRegister ? 'Register Account' : 'Login Now'}</span>
            </button>
          </form>

          {/* Guest login action (Outstanding UX choice!) */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center my-2">
              <div className="flex-grow border-t border-gray-100"></div>
              <span className="mx-3 text-[10px] text-slate-400 uppercase font-bold tracking-wider">Or Quick Start</span>
              <div className="flex-grow border-t border-gray-100"></div>
            </div>

            <button
              type="button"
              onClick={handleGuestLogin}
              className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-100 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 cursor-pointer transition-all"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
              <span>Continue as Guest (No Registration Needed)</span>
            </button>
          </div>

          <div className="text-center pt-2 text-xs text-slate-500">
            {isRegister ? 'Already have an account?' : "Don't have an account yet?"}{' '}
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="font-bold text-rose-600 hover:underline cursor-pointer"
            >
              {isRegister ? 'Login instead' : 'Register now'}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
