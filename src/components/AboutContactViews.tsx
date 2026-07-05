import React, { useState } from 'react';
import { ViewType } from '../types';
import { Mail, Phone, MapPin, Send, CheckCircle, Shield, Award, Heart } from 'lucide-react';

interface AboutContactProps {
  view: 'about' | 'contact' | 'privacy' | 'terms';
  setView: (view: ViewType) => void;
}

export const AboutContactViews: React.FC<AboutContactProps> = ({ view, setView }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', email: '', subject: '', message: '' });
        setSubmitted(false);
      }, 3000);
    }
  };

  if (view === 'about') {
    return (
      <div className="space-y-12 pb-16 text-left max-w-4xl mx-auto">
        <div className="text-center space-y-4">
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-slate-800">About Us</h1>
          <p className="text-gray-500 text-sm sm:text-base">Empowering families and candidates to create stunning biodatas for free since 2025.</p>
        </div>

        <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm space-y-6 leading-relaxed">
          <p className="text-gray-600 text-sm sm:text-base">
            Welcome to <strong>FreeBiodataMaker</strong>! We are dedicated to providing the most elegant, traditional, and completely free matrimonial biodata and professional resume building experience. 
          </p>
          <p className="text-gray-600 text-sm sm:text-base">
            In many cultures, especially in India, a matrimonial biodata is the very first step of an auspicious connection. We believe that presenting yourself clearly, beautifully, and respectfully shouldn't require complex graphic design software or expensive paid agencies. That is why we built a completely custom, easy-to-use editor with high-definition printable layouts.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
            <div className="p-5 border border-rose-50 bg-rose-50/10 rounded-2xl text-center space-y-2">
              <div className="bg-rose-100/50 p-3 rounded-full w-10 h-10 flex items-center justify-center text-rose-600 mx-auto">
                <Heart className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm">Made with Love</h4>
              <p className="text-gray-400 text-xs">Handcrafted layouts tailored perfectly to matrimonial standards.</p>
            </div>

            <div className="p-5 border border-amber-50 bg-amber-50/10 rounded-2xl text-center space-y-2">
              <div className="bg-amber-100/50 p-3 rounded-full w-10 h-10 flex items-center justify-center text-amber-600 mx-auto">
                <Shield className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm">100% Free & Secure</h4>
              <p className="text-gray-400 text-xs">No hidden charges, premium paywalls, or sharing of personal data.</p>
            </div>

            <div className="p-5 border border-teal-50 bg-teal-50/10 rounded-2xl text-center space-y-2">
              <div className="bg-teal-100/50 p-3 rounded-full w-10 h-10 flex items-center justify-center text-teal-600 mx-auto">
                <Award className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm">Premium Quality</h4>
              <p className="text-gray-400 text-xs">Vector printable PDF layouts with decorative border customizations.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'contact') {
    return (
      <div className="space-y-12 pb-16 text-left max-w-5xl mx-auto">
        <div className="text-center space-y-4">
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-slate-800">Contact Us</h1>
          <p className="text-gray-500 text-sm sm:text-base">Have any questions, feature requests, or business proposals? Drop us a message.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Form on Left */}
          <div className="md:col-span-7 bg-white border border-gray-100 p-6 sm:p-8 rounded-3xl shadow-sm">
            {submitted ? (
              <div className="text-center py-10 space-y-4 animate-in zoom-in duration-300">
                <div className="bg-emerald-100 text-emerald-600 w-14 h-14 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <h3 className="font-bold text-slate-800 text-xl">Message Sent Successfully!</h3>
                <p className="text-gray-500 text-sm max-w-xs mx-auto">
                  Thank you for reaching out. We will get back to your query within 24-48 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-100 rounded-xl text-sm"
                      placeholder="e.g. Amit Patel"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-100 rounded-xl text-sm"
                      placeholder="e.g. amit@gmail.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">Subject</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-100 rounded-xl text-sm"
                    placeholder="e.g. Feature suggestion / Bug report"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">Message Description</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-100 rounded-xl text-sm"
                    rows={5}
                    placeholder="Describe your question or feedback in detail here..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white font-bold rounded-xl text-sm flex items-center justify-center space-x-1.5 cursor-pointer shadow-md shadow-rose-100"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Details on Right */}
          <div className="md:col-span-5 space-y-6">
            <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-6">
              <h3 className="font-serif font-bold text-xl">Get in touch directly</h3>
              <p className="text-slate-400 text-xs sm:text-sm">We are active on all workdays to respond to support tickets and custom queries.</p>

              <div className="space-y-4 pt-4 text-xs sm:text-sm">
                <div className="flex items-start space-x-3">
                  <Mail className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold">Email Support</h5>
                    <p className="text-slate-400">support@freebiodatamaker.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold">WhatsApp Hotline</h5>
                    <p className="text-slate-400">+91 99887 76655</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold">Main Headquarters</h5>
                    <p className="text-slate-400">Tech Park Hub, Sector 62, Noida, Uttar Pradesh - 201301</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Legal Privacy views
  if (view === 'privacy') {
    return (
      <div className="space-y-12 pb-16 text-left max-w-4xl mx-auto">
        <div className="text-center space-y-4">
          <h1 className="font-serif text-3xl font-black text-slate-800">Privacy Policy</h1>
          <p className="text-gray-400 text-xs">Last updated: January 2026</p>
        </div>

        <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm space-y-6 leading-relaxed text-sm text-slate-600">
          <h3 className="font-bold text-slate-800 text-base">1. Information Collection</h3>
          <p>
            When you build a biodata, we collect the personal data you enter (including name, qualifications, birth details, family information, and photos). We do not store this data unless you explicitly log in to save your draft to the database. Guest data is saved only in local storage on your browser cache.
          </p>

          <h3 className="font-bold text-slate-800 text-base">2. Information Usage</h3>
          <p>
            We strictly use your information to compile, format, and render your matrimonial biodata PDF or plain text layouts. We will never sell, lease, or rent your personal information to third-party matrimonial matching agencies, advertisers, or brokers.
          </p>

          <h3 className="font-bold text-slate-800 text-base">3. Security Controls</h3>
          <p>
            All data transmitted over our portal is encrypted using Standard SSL encryption protocols. We use secure databases for user accounts to ensure absolute safety and privacy.
          </p>
        </div>
      </div>
    );
  }

  // Terms & Conditions
  return (
    <div className="space-y-12 pb-16 text-left max-w-4xl mx-auto">
      <div className="text-center space-y-4">
        <h1 className="font-serif text-3xl font-black text-slate-800">Terms & Conditions</h1>
        <p className="text-gray-400 text-xs">Last updated: January 2026</p>
      </div>

      <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm space-y-6 leading-relaxed text-sm text-slate-600">
        <h3 className="font-bold text-slate-800 text-base">1. Acceptance of Terms</h3>
        <p>
          By accessing and using FreeBiodataMaker, you agree to be bound by these Terms and Conditions. If you do not accept these terms, you are forbidden from utilizing our website builders.
        </p>

        <h3 className="font-bold text-slate-800 text-base">2. User Accounts & Responsibilities</h3>
        <p>
          You agree to provide true, accurate, and correct details inside your matrimonial biodatas or professional resumes. You are strictly forbidden from impersonating other real individuals, creating fake matrimonial profiles, or uploading offensive profile pictures.
        </p>

        <h3 className="font-bold text-slate-800 text-base">3. Intellectual Property</h3>
        <p>
          The layout engines, template border borders, religious and custom vector symbols, website design, logo, brand assets, and custom AI tools are the sole intellectual property of FreeBiodataMaker. You cannot clone or distribute our templates for commercial gain.
        </p>
      </div>
    </div>
  );
};
