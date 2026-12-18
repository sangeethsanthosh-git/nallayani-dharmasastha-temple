import React from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import GrandChronicle from './GrandChronicle';

export default function GrandHistoryPage({ onBack }) {
  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#4A332B] font-malayalam">
      <header className="sticky top-0 z-40 bg-[#180e0a]/95 backdrop-blur-xl border-b border-[#D8A43A]/40 shadow-lg">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3D1414] hover:bg-[#521B1B] text-[#FAF7F0] border border-[#D8A43A]/50 text-xs sm:text-sm font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#F5C255]" />
            <span>തിരികെ പോകുക</span>
          </button>

          <div className="flex items-center gap-2.5 text-right">
            <BookOpen className="w-4 h-4 text-[#F5C255] hidden sm:block" />
            <div>
              <p className="text-xs sm:text-sm font-bold text-[#FAF7F0]">ക്ഷേത്രചരിത്രം</p>
              <p className="text-[11px] text-[#F5C255]/85">നല്ലായണി ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്രം</p>
            </div>
          </div>
        </div>
      </header>

      <main>
        <GrandChronicle isFullPage />
      </main>
    </div>
  );
}
