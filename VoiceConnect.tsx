import React from 'react';

export default function VoiceConnect({ onBack }: { onBack: () => void }) {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col max-w-md mx-auto border-x border-slate-200 dark:border-slate-800">
      {/* Header */}
      <header className="flex items-center bg-white dark:bg-slate-900 p-4 pb-2 justify-between sticky top-0 z-10 shadow-sm">
        <button 
          onClick={onBack}
          className="text-primary flex size-12 shrink-0 items-center justify-center"
        >
          <span className="material-symbols-outlined text-3xl">arrow_back</span>
        </button>
        <h2 className="text-slate-900 dark:text-slate-100 text-xl font-bold leading-tight tracking-tight flex-1 text-center font-display">Family Connect</h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex items-center justify-center rounded-xl h-12 w-12 bg-primary/10 text-primary">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        {/* Voice Interaction Area */}
        <div className="flex flex-col items-center pt-8 pb-6 px-4">
          <div className="relative flex items-center justify-center mb-8">
            {/* Visual Feedback Rings */}
            <div className="pulse-ring w-40 h-40 scale-110"></div>
            <div className="pulse-ring w-40 h-40 scale-125 opacity-10"></div>
            {/* Avatar */}
            <div className="relative z-10 bg-primary/20 p-2 rounded-full border-4 border-primary shadow-lg">
              <img 
                alt="Friendly AI Avatar" 
                className="w-32 h-32 rounded-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGz_BaR60qMYMWSfdRsCvT1TSOJQ_2R4vuQ6e_Ft4hTHvL-1YGTcqCv0jIcoZQ59v2gfNgzx1lsfHiXrUfxxtqdWNe1Z4g4_k8Cj8DA1OU3HoPVrJf2PE3ILoFHS02kQCY-kjtIywI9Yx36BquUZov-Kr1CArEqD2egQ0Yy6vfglBjSCMx8xvJpu3fuXb7BbbCMFSRWaZ2vcWb_ghkD5-5FvbuAVqTiYzK1kQNKMUEH452c6M039USwI2NOP4qDspNTMLaLCRlaaI" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-1 right-1 bg-green-500 w-6 h-6 rounded-full border-4 border-white dark:border-slate-900"></div>
            </div>
          </div>
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Listening...</h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">I'm here to help you</p>
          </div>
        </div>

        {/* Transcription/Translation Card */}
        <div className="mx-4 mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md border border-slate-100 dark:border-slate-700">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary mb-1 block">Español</span>
                <p className="text-xl font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                  "¿Cómo estás hoy, cariño? Quería saludarte."
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 block">English</span>
                <p className="text-lg font-normal text-slate-600 dark:text-slate-300 italic">
                  "How are you today, honey? I wanted to say hello."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Action Video Calls */}
        <div className="px-4 mb-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">videocam</span>
            Call Family
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {/* Contact Card 1 */}
            <button className="flex items-center p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 active:scale-[0.98] transition-transform">
              <img 
                alt="Grandson Profile" 
                className="w-16 h-16 rounded-full mr-4 border-2 border-primary/30" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaD_kxnPq7_tKiIuCmKYC-5VGcl4eQA47NgPxwNKYGi303asMevcEA9OJ5tXzQfNrVhh-xj8QjePuHpxVNDJqQ0TTUZEkYpDxJyXya_oIjZ3trcg_B7aKo7sFU1Kdff5WLGDco7GlPbUY8nRMpm8ezWDHO7QTt6wYRuWIr27JxfXWgW5pa_tbd3KPE8S_Cf2HXly3qTvZOIVBFVFMAbEfpfPyUPgRA84JrEj9LGiWtZNzaTmgO5zj9MblSUz-l-UYS6WF_dbJVt98" 
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 text-left">
                <h4 className="font-bold text-lg text-slate-800 dark:text-white leading-tight">Call Mateo</h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Grandson</p>
              </div>
              <div className="bg-primary text-white p-3 rounded-full">
                <span className="material-symbols-outlined">video_call</span>
              </div>
            </button>
            {/* Contact Card 2 */}
            <button className="flex items-center p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 active:scale-[0.98] transition-transform">
              <img 
                alt="Daughter Profile" 
                className="w-16 h-16 rounded-full mr-4 border-2 border-primary/30" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBT_XhIWUoSXPbzsQP7r4qoNU3tTKFgTx9VkxluYadZs8VbgdKK9kMwWm6GU9MpplFgCCSQbgG_zkOx-c9_EmCDBYg6sIpCK7nLo4ZklUWwdRiS5tDrIkl7AhgMxYhzcJ5sStMsEw1-00Y7aGnWQS2DhtuuTU0wwBu10l9BINhV4dcnrdZcsVEAeWKtPYnOBy48lmWIWezNLHGznloqEoC0xpcfAAkbl8yNthyoZv4lYVggyCNKAlS5Zeq4gCZNrllykgSrQNbT7ko" 
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 text-left">
                <h4 className="font-bold text-lg text-slate-800 dark:text-white leading-tight">Call Elena</h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Daughter</p>
              </div>
              <div className="bg-primary text-white p-3 rounded-full">
                <span className="material-symbols-outlined">video_call</span>
              </div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
