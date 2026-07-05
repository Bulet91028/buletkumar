import React, { useState } from 'react';
import { ViewType, BiodataTemplate } from '../types';
import { templates } from '../templates';
import { Search, Grid, Heart, FileText, Check, ArrowRight } from 'lucide-react';

interface TemplatesViewProps {
  setView: (view: ViewType) => void;
  setCreateType: (type: 'matrimonial' | 'resume') => void;
  setSelectedTemplate: (templateId: string) => void;
}

export const TemplatesView: React.FC<TemplatesViewProps> = ({ 
  setView, 
  setCreateType, 
  setSelectedTemplate 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Designs' },
    { id: 'traditional', label: 'Traditional Designs' },
    { id: 'royal', label: 'Royal Designs' },
    { id: 'modern', label: 'Modern Designs' },
    { id: 'minimal', label: 'Minimal / Resume' }
  ];

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || template.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSelectTemplate = (template: BiodataTemplate) => {
    // Resume category templates are for resumes, other categories are matrimonial
    const type = template.category === 'minimal' ? 'resume' : 'matrimonial';
    setCreateType(type);
    setSelectedTemplate(template.id);
    setView('create');
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="font-serif text-3xl sm:text-5xl font-black text-slate-800">
          Choose a Perfect Template
        </h1>
        <p className="text-gray-500 text-sm sm:text-base">
          Browse our selection of professionally designed templates. Switch colors, fonts, and borders at any time inside the editor.
        </p>
      </div>

      {/* Filters and Search Bar */}
      <div className="bg-white border border-gray-100 p-4 sm:p-6 rounded-2xl shadow-sm space-y-4 md:space-y-0 md:flex md:items-center md:justify-between gap-6 max-w-6xl mx-auto">
        {/* Category Pill Buttons */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-md'
                  : 'bg-gray-50 hover:bg-rose-50 text-gray-600 hover:text-rose-600'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search templates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {filteredTemplates.length > 0 ? (
          filteredTemplates.map((template) => {
            const isResume = template.category === 'minimal';
            return (
              <div 
                key={template.id}
                className="group bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl hover:border-rose-100 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Visual template box mockup */}
                <div className="p-6 bg-slate-100/50 h-64 flex items-center justify-center relative">
                  <div 
                    className="w-11/12 h-5/6 border-4 rounded-lg flex flex-col items-center justify-center p-4 relative shadow-md transform group-hover:scale-102 transition-transform duration-300 overflow-hidden"
                    style={{ 
                      borderColor: template.id === 'maharaja-gold' ? '#4B2C04' : template.themeColor,
                      backgroundColor: template.id === 'maharaja-gold' ? '#FFFDF6' : template.id === 'pastel-peach-floral' ? '#FFFCFA' : template.id === 'saffron-marigold' ? '#FFFDF0' : template.id === 'peacock-divine' ? '#F5F2EB' : '#ffffff' 
                    }}
                  >
                    {/* Watermark mandala in miniature */}
                    {(template.id === 'shree-ganesha' || template.id === 'saffron-marigold') && (
                      <div className="absolute inset-0 flex items-center justify-center opacity-5 select-none pointer-events-none">
                        <span className="text-5xl">❈</span>
                      </div>
                    )}

                    {/* Corner Ornaments */}
                    {(template.id === 'maharaja-gold' || template.id === 'emerald-majesty' || template.id === 'peacock-divine') && (
                      <>
                        <span className="absolute top-1 left-1 text-[8px] opacity-40 font-bold" style={{ color: template.secondaryColor || '#D4AF37' }}>✥</span>
                        <span className="absolute top-1 right-1 text-[8px] opacity-40 font-bold" style={{ color: template.secondaryColor || '#D4AF37' }}>✥</span>
                        <span className="absolute bottom-1 left-1 text-[8px] opacity-40 font-bold" style={{ color: template.secondaryColor || '#D4AF37' }}>✥</span>
                        <span className="absolute bottom-1 right-1 text-[8px] opacity-40 font-bold" style={{ color: template.secondaryColor || '#D4AF37' }}>✥</span>
                      </>
                    )}

                    {template.id === 'pastel-peach-floral' && (
                      <>
                        <span className="absolute top-1.5 left-1.5 text-[8px] opacity-40 font-bold text-rose-400">✿</span>
                        <span className="absolute top-1.5 right-1.5 text-[8px] opacity-40 font-bold text-rose-400">✿</span>
                      </>
                    )}

                    {/* Inner miniature border line */}
                    <div 
                      className="absolute inset-1.5 border rounded flex flex-col items-center justify-center p-2"
                      style={{ 
                        borderStyle: template.id === 'shree-ganesha' ? 'dashed' : template.id === 'saffron-marigold' ? 'dotted' : 'solid',
                        borderColor: template.id === 'pastel-peach-floral' ? template.themeColor + '20' : template.secondaryColor || template.themeColor + '30',
                        borderWidth: template.id === 'minimal-slate' || template.id === 'navy-professional' ? '0px' : '1px'
                      }}
                    >
                      {/* Symbol */}
                      <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: template.themeColor + '15' }}>
                        <span className="text-[10px]" style={{ color: template.themeColor }}>
                          {isResume ? 'CV' : template.id === 'shree-ganesha' ? 'ॐ' : '✦'}
                        </span>
                      </div>

                      {/* Miniature profile mock elements */}
                      <div className="w-full space-y-1 mt-3">
                        <div className="w-2/3 h-1.5 bg-slate-200/80 rounded mx-auto"></div>
                        <div className="w-1/2 h-1 bg-slate-100 rounded mx-auto"></div>
                        
                        <div className="pt-2 grid grid-cols-2 gap-x-2 gap-y-1.5 w-full px-2">
                          <div className="h-0.5 bg-slate-100 rounded"></div>
                          <div className="h-0.5 bg-slate-100 rounded"></div>
                          <div className="h-0.5 bg-slate-100 rounded"></div>
                          <div className="h-0.5 bg-slate-100 rounded"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Dark hover layer with Action button */}
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                    <button
                      onClick={() => handleSelectTemplate(template)}
                      className="px-5 py-2.5 bg-white text-rose-700 font-bold rounded-xl text-sm hover:bg-rose-50 shadow-lg transform scale-90 group-hover:scale-100 transition-all cursor-pointer flex items-center space-x-1.5"
                    >
                      <span>Use This Template</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <p className="text-white text-[10px] mt-2 bg-slate-900/60 px-2 py-1 rounded-full backdrop-blur-sm">
                      {isResume ? 'Resume Layout' : 'Biodata Layout'}
                    </p>
                  </div>
                </div>

                {/* Footer Details */}
                <div className="p-6 border-t border-gray-50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rose-50 text-rose-700">
                      {template.category}
                    </span>
                    <div className="flex space-x-1.5">
                      <span className="w-3.5 h-3.5 rounded-full border border-gray-200" style={{ backgroundColor: template.themeColor }}></span>
                      <span className="w-3.5 h-3.5 rounded-full border border-gray-200" style={{ backgroundColor: template.secondaryColor }}></span>
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-slate-800 text-lg group-hover:text-rose-600 transition-colors">
                    {template.name}
                  </h3>
                  
                  <p className="text-gray-400 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                    {template.description}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full py-16 text-center space-y-4">
            <div className="bg-rose-50 text-rose-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
              ?
            </div>
            <h3 className="font-bold text-slate-800 text-xl">No templates found</h3>
            <p className="text-gray-400 max-w-xs mx-auto text-sm">
              Try modifying your search filter or keyword to discover other professional layouts.
            </p>
          </div>
        )}
      </div>

      {/* Propose/Suggest templates banner */}
      <section className="bg-gradient-to-r from-slate-900 to-rose-950 text-white rounded-3xl p-8 sm:p-12 text-center max-w-6xl mx-auto space-y-6 shadow-xl shadow-slate-950/10">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-black">
            Need a Completely Custom Style?
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Every template inside our editor can be customized. You can dynamically modify font pairings, adjust theme colors using hex inputs, choose border styles (floral, royal, modern), and add religious or neutral symbols dynamically!
          </p>
          <button
            onClick={() => {
              setCreateType('matrimonial');
              setView('create');
            }}
            className="px-6 py-3 bg-white text-rose-950 rounded-xl font-bold hover:bg-rose-50 shadow-md transition-all cursor-pointer text-sm"
          >
            Start Designing from Scratch
          </button>
        </div>
      </section>
    </div>
  );
};
