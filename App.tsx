import React, { useState } from 'react';
import SearchSection from './components/SearchSection';
import RecommendationSection from './components/RecommendationSection';
import { CommandIcon, GlobeIcon } from './components/Icons';

function App() {
  const [activeTab, setActiveTab] = useState<'search' | 'recommend'>('search');

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7] relative">
      
      {/* Minimalist Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-black text-white p-1.5 rounded-lg">
              <CommandIcon size={18} />
            </div>
            <span className="font-semibold text-[#1d1d1f] text-lg tracking-tight">Juanwang</span>
          </div>
          
          <div className="text-xs font-medium text-gray-500 hidden sm:block">
            卷王留學全球系統
          </div>
        </div>
      </nav>

      {/* Hero / Header */}
      <header className="pt-16 pb-10 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-[#1d1d1f] mb-6 tracking-tight">
            留學規劃，<br/>
            <span className="text-[#86868b]">從未如此清晰。</span>
          </h1>
          <p className="text-lg md:text-xl text-[#1d1d1f] font-light max-w-2xl mx-auto leading-relaxed">
            強大的智能引擎，助您探索全球頂尖學府。精準數據分析，為您的升學之路導航。
          </p>
        </div>
      </header>

      {/* iOS Style Segmented Control */}
      <div className="flex justify-center mb-12 px-4 sticky top-20 z-40">
         <div className="bg-[#E8E8ED]/80 backdrop-blur-md p-1 rounded-xl flex shadow-sm">
            <button
              onClick={() => setActiveTab('search')}
              className={`px-8 py-2 rounded-[9px] text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                activeTab === 'search'
                  ? 'bg-white text-black shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <GlobeIcon size={16} />
              大學搜索
            </button>
            <button
              onClick={() => setActiveTab('recommend')}
              className={`px-8 py-2 rounded-[9px] text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                activeTab === 'recommend'
                  ? 'bg-white text-black shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <CommandIcon size={16} />
              智能推薦
            </button>
         </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-grow px-4 sm:px-6 lg:px-8 pb-20">
        {activeTab === 'search' ? <SearchSection /> : <RecommendationSection />}
      </main>
      
      {/* Simple Footer */}
      <footer className="border-t border-gray-200 py-10 text-center">
        <div className="max-w-4xl mx-auto px-4 flex flex-col items-center gap-4">
           <p className="text-xs text-gray-400">
             © {new Date().getFullYear()} 卷王留學 (Juanwang). Powered by Intelligent Engine.
           </p>
           <div className="flex gap-4 text-xs text-gray-500">
             <a href="#" className="hover:text-black transition-colors">隱私權政策</a>
             <a href="#" className="hover:text-black transition-colors">使用條款</a>
             <a href="#" className="hover:text-black transition-colors">聯繫我們</a>
           </div>
        </div>
      </footer>
    </div>
  );
}

export default App;