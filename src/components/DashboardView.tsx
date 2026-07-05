import React from 'react';
import { ViewType, BiodataData, UserProfile } from '../types';
import { templates } from '../templates';
import { getSampleBiodata, createNewBiodata } from '../utils';
import { Plus, Edit2, Eye, Copy, Trash2, Calendar, FileText, Heart, Sparkles, Smile } from 'lucide-react';

interface DashboardViewProps {
  setView: (view: ViewType) => void;
  savedBiodatas: BiodataData[];
  currentUser: UserProfile | null;
  setCurrentBiodata: (biodata: BiodataData) => void;
  duplicateBiodata: (id: string) => void;
  deleteBiodata: (id: string) => void;
  loadSampleBiodata: (type: 'matrimonial' | 'resume') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  setView,
  savedBiodatas,
  currentUser,
  setCurrentBiodata,
  duplicateBiodata,
  deleteBiodata,
  loadSampleBiodata
}) => {
  const handleEdit = (bio: BiodataData) => {
    setCurrentBiodata(bio);
    setView('edit');
  };

  const handlePreview = (bio: BiodataData) => {
    setCurrentBiodata(bio);
    setView('preview');
  };

  const handleCreateNew = (type: 'matrimonial' | 'resume') => {
    const newBio = createNewBiodata(type);
    setCurrentBiodata(newBio);
    setView('create');
  };

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'N/A';
    }
  };

  return (
    <div className="space-y-10 pb-16">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 rounded-3xl p-6 sm:p-10 text-white shadow-lg flex flex-col sm:flex-row justify-between items-center space-y-6 sm:space-y-0">
        <div className="space-y-2 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start space-x-2">
            <Smile className="h-5 w-5 text-amber-200" />
            <span className="text-amber-100 font-semibold tracking-wider text-xs uppercase">
              Free Biodata Maker Dashboard
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-4.5xl font-black tracking-tight leading-none">
            Namaste, {currentUser?.displayName || 'Guest User'}!
          </h1>
          <p className="text-rose-100 text-xs sm:text-sm max-w-xl">
            Create, manage, and download all your professional biodata profiles and resume bios in one simple place.
          </p>
        </div>

        {/* Quick Create Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <button
            onClick={() => handleCreateNew('matrimonial')}
            className="flex items-center justify-center space-x-1.5 px-4 py-2.5 bg-white text-rose-700 font-bold rounded-xl text-xs hover:bg-rose-50 transition-all cursor-pointer shadow-md"
          >
            <Plus className="h-4 w-4" />
            <span>New Biodata</span>
          </button>
          <button
            onClick={() => handleCreateNew('resume')}
            className="flex items-center justify-center space-x-1.5 px-4 py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs hover:bg-slate-800 transition-all cursor-pointer shadow-md"
          >
            <Plus className="h-4 w-4" />
            <span>New Resume</span>
          </button>
        </div>
      </div>

      {/* Demo Load Alert (Outstanding Feature!) */}
      <div className="bg-amber-50 border border-amber-200 p-4 sm:p-5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-start space-x-3 text-amber-900 text-left">
          <div className="bg-amber-100 p-2 rounded-xl text-amber-700 mt-0.5">
            <Sparkles className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <h4 className="font-bold text-sm sm:text-base">Want to see a live preview instantly?</h4>
            <p className="text-xs text-amber-700 leading-relaxed max-w-xl">
              Don't waste time typing! Load our fully detailed demo profiles with standard Astro, Family, Education and Expectation details to see how the print templates look.
            </p>
          </div>
        </div>

        <div className="flex gap-2 w-full md:w-auto shrink-0 justify-center">
          <button
            onClick={() => loadSampleBiodata('matrimonial')}
            className="px-3.5 py-2 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer"
          >
            Load Sample Biodata
          </button>
          <button
            onClick={() => loadSampleBiodata('resume')}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer"
          >
            Load Sample Resume
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="space-y-6">
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-800">
          Your Saved Biodatas ({savedBiodatas.length})
        </h2>

        {savedBiodatas.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedBiodatas.map((bio) => {
              const matchedTemplate = templates.find((t) => t.id === bio.templateId);
              const isMatrimonial = bio.type === 'matrimonial';
              
              return (
                <div 
                  key={bio.id}
                  className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md hover:border-rose-100 transition-all p-5 sm:p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center space-x-1 ${
                        isMatrimonial 
                          ? 'bg-rose-50 text-rose-700' 
                          : 'bg-amber-50 text-amber-700'
                      }`}>
                        {isMatrimonial ? <Heart className="h-3 w-3 inline fill-rose-100" /> : <FileText className="h-3 w-3 inline" />}
                        <span>{isMatrimonial ? 'Biodata' : 'Resume'}</span>
                      </span>
                      
                      <div className="flex space-x-1 text-slate-400">
                        <Calendar className="h-3 w-3 mt-0.5" />
                        <span className="text-[10px]">{formatDate(bio.updatedAt)}</span>
                      </div>
                    </div>

                    {/* Title & Name */}
                    <div className="space-y-1">
                      <h3 className="font-bold text-slate-800 text-base sm:text-lg line-clamp-1">
                        {bio.title}
                      </h3>
                      <p className="text-slate-500 text-xs sm:text-sm">
                        Name: <span className="font-semibold text-slate-700">{bio.personal.fullName || 'Not Filled Yet'}</span>
                      </p>
                      <p className="text-slate-400 text-xs line-clamp-1">
                        Template: {matchedTemplate?.name || 'Standard'}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-gray-50 grid grid-cols-4 gap-2">
                    <button
                      onClick={() => handleEdit(bio)}
                      title="Edit details"
                      className="flex items-center justify-center p-2 rounded-xl border border-gray-100 text-slate-600 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-100 transition-colors cursor-pointer text-xs"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    
                    <button
                      onClick={() => handlePreview(bio)}
                      title="Preview and print/download"
                      className="flex items-center justify-center p-2 rounded-xl border border-gray-100 text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 hover:border-emerald-100 transition-colors cursor-pointer text-xs"
                    >
                      <Eye className="h-4 w-4" />
                    </button>

                    <button
                      onClick={() => duplicateBiodata(bio.id)}
                      title="Duplicate profile"
                      className="flex items-center justify-center p-2 rounded-xl border border-gray-100 text-slate-600 hover:text-amber-600 hover:bg-amber-50 hover:border-amber-100 transition-colors cursor-pointer text-xs"
                    >
                      <Copy className="h-4 w-4" />
                    </button>

                    <button
                      onClick={() => deleteBiodata(bio.id)}
                      title="Delete profile"
                      className="flex items-center justify-center p-2 rounded-xl border border-gray-100 text-slate-600 hover:text-red-600 hover:bg-red-50 hover:border-red-100 transition-colors cursor-pointer text-xs"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white border border-gray-100 p-10 sm:p-16 rounded-3xl text-center space-y-6 max-w-xl mx-auto">
            <div className="bg-rose-50 text-rose-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-inner shadow-rose-100">
              <FileText className="h-8 w-8 text-rose-600" />
            </div>
            <div className="space-y-2">
              <h3 className="font-serif font-bold text-slate-800 text-xl">Create your very first Biodata</h3>
              <p className="text-gray-400 text-sm max-w-xs mx-auto leading-relaxed">
                You don't have any saved designs yet. Get started by creating a matrimonial biodata or a professional resume.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-xs mx-auto">
              <button
                onClick={() => handleCreateNew('matrimonial')}
                className="flex items-center justify-center space-x-1.5 px-4 py-2.5 bg-rose-600 text-white font-bold rounded-xl text-xs hover:bg-rose-700 transition-all cursor-pointer shadow-sm shadow-rose-100"
              >
                <Plus className="h-4 w-4" />
                <span>Matrimonial Biodata</span>
              </button>
              <button
                onClick={() => handleCreateNew('resume')}
                className="flex items-center justify-center space-x-1.5 px-4 py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs hover:bg-slate-800 transition-all cursor-pointer shadow-sm"
              >
                <Plus className="h-4 w-4" />
                <span>Job Resume</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
