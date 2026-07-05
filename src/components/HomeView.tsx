import React from 'react';
import { ViewType } from '../types';
import { templates } from '../templates';
import { Heart, FileText, CheckCircle, Download, Smartphone, Sparkles, Shield, Compass, ChevronRight } from 'lucide-react';

interface HomeViewProps {
  setView: (view: ViewType) => void;
  setCreateType: (type: 'matrimonial' | 'resume') => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ setView, setCreateType }) => {
  const handleStart = (type: 'matrimonial' | 'resume') => {
    setCreateType(type);
    setView('create');
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-rose-50/50 via-amber-50/20 to-white pt-12 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center relative z-10 space-y-8">
          <div className="inline-flex items-center space-x-1 bg-rose-50 border border-rose-100 px-3 py-1.5 rounded-full text-rose-700 text-xs sm:text-sm font-semibold animate-bounce">
            <Sparkles className="h-4 w-4" />
            <span>AI-Powered Bio Generator Included!</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-none max-w-4xl mx-auto">
            Create Beautiful <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-amber-600">Biodata & Resumes</span> in Minutes
          </h1>

          <p className="text-gray-600 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Elegantly designed marriage biodatas and professional job resumes. Download print-ready PDFs and image formats instantly for free.
          </p>

          {/* Core Decision Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto pt-8">
            {/* Matrimonial Choice */}
            <div 
              onClick={() => handleStart('matrimonial')}
              className="group relative bg-white border border-rose-100 hover:border-rose-400 p-8 rounded-3xl shadow-xl shadow-rose-100/30 hover:shadow-2xl hover:shadow-rose-100/50 transition-all duration-300 cursor-pointer text-left flex flex-col justify-between h-80 overflow-hidden transform hover:-translate-y-1"
            >
              <div className="absolute right-0 top-0 -mr-16 -mt-16 w-48 h-48 bg-rose-50 rounded-full group-hover:scale-110 transition-transform duration-300 z-0"></div>
              
              <div className="relative z-10 space-y-4">
                <div className="bg-rose-500 text-white p-4 rounded-2xl w-14 h-14 flex items-center justify-center shadow-lg shadow-rose-100">
                  <Heart className="h-7 w-7 text-white fill-rose-100/30 group-hover:scale-115 transition-transform" />
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-800">
                  Traditional Biodata
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Auspicious designs featuring Ganesha, Om, Swastik & floral themes. Include Horoscope, Astro details, Family background, and Partner preferences.
                </p>
              </div>

              <div className="relative z-10 flex items-center text-rose-600 font-semibold text-sm group-hover:text-rose-700">
                <span>Create Traditional Biodata</span>
                <ChevronRight className="h-4 w-4 ml-1 transform group-hover:translate-x-1.5 transition-transform" />
              </div>
            </div>

            {/* Resume Choice */}
            <div 
              onClick={() => handleStart('resume')}
              className="group relative bg-white border border-amber-100 hover:border-amber-400 p-8 rounded-3xl shadow-xl shadow-amber-100/20 hover:shadow-2xl hover:shadow-amber-100/40 transition-all duration-300 cursor-pointer text-left flex flex-col justify-between h-80 overflow-hidden transform hover:-translate-y-1"
            >
              <div className="absolute right-0 top-0 -mr-16 -mt-16 w-48 h-48 bg-amber-50 rounded-full group-hover:scale-110 transition-transform duration-300 z-0"></div>

              <div className="relative z-10 space-y-4">
                <div className="bg-amber-500 text-white p-4 rounded-2xl w-14 h-14 flex items-center justify-center shadow-lg shadow-amber-100">
                  <FileText className="h-7 w-7 text-white group-hover:scale-115 transition-transform" />
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-800">
                  Professional Resume
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Clean, modern, and minimal professional layouts. Ideal for job interviews, general job applications, and career portfolios.
                </p>
              </div>

              <div className="relative z-10 flex items-center text-amber-700 font-semibold text-sm group-hover:text-amber-800">
                <span>Create Job Resume</span>
                <ChevronRight className="h-4 w-4 ml-1 transform group-hover:translate-x-1.5 transition-transform" />
              </div>
            </div>
          </div>
        </div>

        {/* Floating background blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-rose-200/20 rounded-full blur-3xl z-0 pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl z-0 pointer-events-none"></div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-slate-800">
            Create Biodata in 3 Simple Steps
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm sm:text-base">
            No design skills needed. Our wizard guides you through the entire process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center pt-4">
          {/* Step 1 */}
          <div className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative">
            <div className="bg-rose-50 text-rose-600 font-bold text-lg w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-6">
              1
            </div>
            <h3 className="font-bold text-slate-800 text-lg mb-3">Fill in Details</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Enter your personal, educational, family, and astro details step-by-step. Use our AI Assistant to generate beautiful bio descriptions automatically!
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative">
            <div className="bg-amber-50 text-amber-600 font-bold text-lg w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-6">
              2
            </div>
            <h3 className="font-bold text-slate-800 text-lg mb-3">Choose & Customize Template</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Choose from a variety of traditional and modern templates. Customize colors, borders, header symbols (Ganesha, Om, Swastik), and fonts.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative">
            <div className="bg-emerald-50 text-emerald-600 font-bold text-lg w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-6">
              3
            </div>
            <h3 className="font-bold text-slate-800 text-lg mb-3">Instant PDF Download</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Preview your customized biodata in high definition. Download it as a printable PDF file or share it on WhatsApp in seconds.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Templates */}
      <section className="bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-left space-y-2">
              <h2 className="font-serif text-2xl sm:text-3.5xl font-black text-slate-800">
                Premium Auspicious Templates
              </h2>
              <p className="text-gray-500 text-sm">
                Each design is handcrafted carefully to meet cultural standards and modern aesthetics.
              </p>
            </div>
            <button
              onClick={() => setView('templates')}
              className="px-5 py-2.5 bg-rose-600 text-white rounded-xl font-semibold hover:bg-rose-700 transition-colors shadow-sm cursor-pointer text-sm"
            >
              See All Templates
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {templates.slice(0, 4).map((template) => (
              <div 
                key={template.id}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-all group flex flex-col justify-between"
              >
                <div className="p-4 bg-slate-100/50 h-48 flex items-center justify-center relative">
                  <div 
                    className="w-11/12 h-5/6 border-2 border-double rounded-md flex flex-col items-center justify-center p-3 relative bg-white shadow-sm"
                    style={{ borderColor: template.themeColor }}
                  >
                    {/* Decorative header symbol mockup */}
                    <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: template.themeColor + '15' }}>
                      <span className="text-[8px]" style={{ color: template.themeColor }}>ॐ</span>
                    </div>
                    {/* Line bars representing content mockup */}
                    <div className="w-full space-y-1.5 mt-4">
                      <div className="w-2/3 h-1.5 bg-slate-200 rounded mx-auto"></div>
                      <div className="w-5/6 h-1 bg-slate-100 rounded mx-auto"></div>
                      <div className="w-4/5 h-1 bg-slate-100 rounded mx-auto"></div>
                      <div className="w-3/4 h-1 bg-slate-100 rounded mx-auto"></div>
                    </div>
                  </div>

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => handleStart('matrimonial')}
                      className="px-4 py-2 bg-white text-rose-700 font-semibold rounded-xl text-xs hover:bg-rose-50 shadow transition-transform transform scale-95 group-hover:scale-100 cursor-pointer"
                    >
                      Use Template
                    </button>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                      {template.category}
                    </span>
                    <div className="flex space-x-1">
                      <span className="w-3 h-3 rounded-full border border-gray-200" style={{ backgroundColor: template.themeColor }}></span>
                      <span className="w-3 h-3 rounded-full border border-gray-200" style={{ backgroundColor: template.secondaryColor }}></span>
                    </div>
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm group-hover:text-rose-600 transition-colors">
                    {template.name}
                  </h4>
                  <p className="text-gray-400 text-xs line-clamp-2">
                    {template.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Features bento section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="font-serif text-3xl font-black text-slate-800">
            Why Choose Free Biodata Maker?
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm">
            We prioritize secure, professional-grade output tailored specifically for Indian requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-rose-50/30 border border-rose-50 p-6 rounded-2xl space-y-3">
            <div className="bg-rose-100/70 p-3 rounded-xl w-11 h-11 flex items-center justify-center text-rose-700">
              <Shield className="h-5 w-5" />
            </div>
            <h4 className="font-bold text-slate-800 text-base">100% Privacy Focused</h4>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
              We never share your personal information. Your biodata remains fully insulated and secure.
            </p>
          </div>

          <div className="bg-amber-50/30 border border-amber-50 p-6 rounded-2xl space-y-3">
            <div className="bg-amber-100/70 p-3 rounded-xl w-11 h-11 flex items-center justify-center text-amber-700">
              <Smartphone className="h-5 w-5" />
            </div>
            <h4 className="font-bold text-slate-800 text-base">Mobile & Desktop Friendly</h4>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
              Create and edit fluidly on your phone or PC. Share direct high-resolution PDFs directly on WhatsApp.
            </p>
          </div>

          <div className="bg-blue-50/30 border border-blue-50 p-6 rounded-2xl space-y-3">
            <div className="bg-blue-100/70 p-3 rounded-xl w-11 h-11 flex items-center justify-center text-blue-700">
              <Download className="h-5 w-5" />
            </div>
            <h4 className="font-bold text-slate-800 text-base">Perfect PDF Formatting</h4>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
              Our layouts are custom-tuned for pristine printing. Single-page constraints prevent overflow or weird page cuts.
            </p>
          </div>

          <div className="bg-emerald-50/30 border border-emerald-50 p-6 rounded-2xl space-y-3">
            <div className="bg-emerald-100/70 p-3 rounded-xl w-11 h-11 flex items-center justify-center text-emerald-700">
              <Compass className="h-5 w-5" />
            </div>
            <h4 className="font-bold text-slate-800 text-base">Auspicious Symbols</h4>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
              Supports Ganesha, Swastik, Om, Ek Onkar, Khanda, Kalash, Bismillah, Cross symbols with customizable headers.
            </p>
          </div>
        </div>
      </section>

      {/* Matrimonial Testimonial */}
      <section className="bg-gradient-to-r from-rose-50 to-amber-50 rounded-3xl max-w-7xl mx-auto p-8 sm:p-12 text-center relative overflow-hidden">
        <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
          <Heart className="h-10 w-10 text-rose-500 fill-rose-500 mx-auto animate-pulse" />
          <p className="font-serif text-lg sm:text-2xl italic text-slate-800 leading-relaxed">
            "We were struggling to create a well-formatted biodata for my brother. FreeBiodataMaker saved us! The design was extremely polished and traditional. The families who saw it commented on how clean and respectful it looked. Highly recommended!"
          </p>
          <div className="space-y-1">
            <h5 className="font-bold text-slate-800">Siddharth & Sneha Mehta</h5>
            <p className="text-gray-400 text-xs sm:text-sm">Matched successfully via shared biodata in 2025</p>
          </div>
        </div>

        {/* background graphics */}
        <div className="absolute top-0 left-0 text-rose-200/20 text-9xl font-serif select-none pointer-events-none transform -translate-x-10 -translate-y-10">“</div>
        <div className="absolute bottom-0 right-0 text-rose-200/20 text-9xl font-serif select-none pointer-events-none transform translate-x-10 translate-y-10">”</div>
      </section>
    </div>
  );
};
