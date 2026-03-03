import React, { useState } from 'react';
import HomeDashboard from './components/HomeDashboard';
import VoiceConnect from './components/VoiceConnect';
import VisualPantry from './components/VisualPantry';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomeDashboard onNavigate={setCurrentPage} />;
      case 'voice':
        return <VoiceConnect onBack={() => setCurrentPage('home')} />;
      case 'pantry':
        return <VisualPantry />;
      default:
        return <HomeDashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md flex gap-2 border-t border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 pb-6 pt-3 z-50">
        <button 
          onClick={() => setCurrentPage('home')}
          className={`flex flex-1 flex-col items-center justify-center gap-1 rounded-full ${currentPage === 'home' ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: currentPage === 'home' ? "'FILL' 1" : "" }}>home</span>
          <p className="text-xs font-bold leading-normal tracking-wide">Home</p>
        </button>
        <button 
          onClick={() => setCurrentPage('voice')}
          className={`flex flex-1 flex-col items-center justify-center gap-1 rounded-full ${currentPage === 'voice' ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: currentPage === 'voice' ? "'FILL' 1" : "" }}>chat_bubble</span>
          <p className="text-xs font-bold leading-normal tracking-wide">Family</p>
        </button>
        <button 
          onClick={() => setCurrentPage('pantry')}
          className={`flex flex-1 flex-col items-center justify-center gap-1 rounded-full ${currentPage === 'pantry' ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: currentPage === 'pantry' ? "'FILL' 1" : "" }}>shopping_basket</span>
          <p className="text-xs font-bold leading-normal tracking-wide">Pantry</p>
        </button>
        <button className="flex flex-1 flex-col items-center justify-center gap-1 text-slate-400 dark:text-slate-500">
          <span className="material-symbols-outlined text-3xl">medical_services</span>
          <p className="text-xs font-bold leading-normal tracking-wide">Health</p>
        </button>
      </div>
    </div>
  );
}
