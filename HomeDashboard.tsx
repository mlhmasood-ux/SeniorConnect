import React from 'react';

export default function HomeDashboard({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-md mx-auto overflow-x-hidden border-x border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark">
      {/* Header Section */}
      <div className="flex items-center p-6 pb-2 justify-between">
        <div className="flex size-16 shrink-0 items-center">
          <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-14 border-4 border-white shadow-sm"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBXZsSvLKVmGFEuPkkNWlY1PeLlQfwR6HPkomc6DijbRABOWGD9HsmJ6s8-kKcaa_9bLKkfGz_nzm4YtbLY3Alcr2b8KR8TJrjEtMGRU2ATduOrB3FM90mJsgnDH5lPKhRgJuMPZBTZ6_fPIAr0OzI86U4C-_LGOBDniM8rUee-4B3jGHHlSqM5vrF8fuxH1Ll_WfroQOCKQSqO-SbyxwAzBTAQq2RaitjO_CzaYiRFLvwQ2T1TESOxx3fQYOwA8Prac9XyDp3VVM8")' }}
          />
        </div>
        <div className="flex-1 px-4">
          <h2 className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-tight">Good Morning,</h2>
          <h1 className="text-slate-900 dark:text-slate-100 text-3xl font-bold leading-tight">Grandma Betty</h1>
        </div>
        <div className="flex w-14 items-center justify-end">
          <button className="flex items-center justify-center rounded-full size-12 bg-white dark:bg-slate-800 shadow-sm text-slate-600 dark:text-slate-300">
            <span className="material-symbols-outlined text-3xl">settings</span>
          </button>
        </div>
      </div>

      {/* Date and Greeting */}
      <div className="px-6 py-4">
        <div className="bg-primary/10 dark:bg-primary/20 rounded-xl p-4 flex items-center gap-4">
          <span className="material-symbols-outlined text-primary text-4xl">wb_sunny</span>
          <div>
            <p className="text-primary font-bold text-lg">It's Monday, Oct 23</p>
            <p className="text-slate-600 dark:text-slate-300">Beautiful sunny day outside.</p>
          </div>
        </div>
      </div>

      {/* Main Dashboard Actions */}
      <div className="flex-1 px-6 py-4">
        <h4 className="text-slate-500 dark:text-slate-400 text-lg font-bold mb-6 px-1">Your Main Buttons</h4>
        <div className="grid grid-cols-2 gap-6">
          {/* TV Button */}
          <button className="tactile-shadow flex flex-col items-center justify-center gap-4 rounded-xl bg-white dark:bg-slate-800 p-8 aspect-square border-2 border-slate-100 dark:border-slate-700">
            <div className="size-20 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>tv</span>
            </div>
            <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">TV</span>
          </button>
          {/* Lights Button */}
          <button className="tactile-shadow flex flex-col items-center justify-center gap-4 rounded-xl bg-white dark:bg-slate-800 p-8 aspect-square border-2 border-slate-100 dark:border-slate-700">
            <div className="size-20 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
            </div>
            <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">Lights</span>
          </button>
          {/* Help Button */}
          <button className="tactile-shadow flex flex-col items-center justify-center gap-4 rounded-xl bg-red-50 dark:bg-red-950/30 p-8 aspect-square border-2 border-red-100 dark:border-red-900/50">
            <div className="size-20 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-red-200 dark:shadow-none">
              <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
            </div>
            <span className="text-2xl font-bold text-red-600 dark:text-red-400">Help</span>
          </button>
          {/* Voice Assistant */}
          <button 
            onClick={() => onNavigate('voice')}
            className="tactile-shadow flex flex-col items-center justify-center gap-4 rounded-xl bg-white dark:bg-slate-800 p-8 aspect-square border-2 border-slate-100 dark:border-slate-700"
          >
            <div className="size-20 bg-primary/20 dark:bg-primary/30 text-primary rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>mic</span>
            </div>
            <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">Talk</span>
          </button>
        </div>
      </div>

      {/* Family Quick Connect */}
      <div className="px-6 py-6 mb-20">
        <h4 className="text-slate-500 dark:text-slate-400 text-lg font-bold mb-4 px-1">Family Members</h4>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          <div className="flex flex-col items-center gap-2 shrink-0">
            <div className="size-16 rounded-full border-4 border-primary p-0.5">
              <div className="bg-cover bg-center size-full rounded-full" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAqHANLCw6QyCA5ndyJn5m8LfS44F7n57fcM35dfNK8aDE3lrzDTI65hm4g8er-p-OYRGkhqbvRBtbxYWtFMSf_tEDFUKF8ebIVARvLL9sODP8dca0scVw7pyW8TgaMdYR2JIdVsDiNdCJi6SjtoGc4q7qpJ-ZUhCoZI8IwAIrkntDBmKKSFaoln-jb6eBi76alo7OEJbi8sMCHKl2dxwADEHiTj-x4Zp_p_8Q2OhR0KqYK_lGDwO7LXp5v0slREMrPKYusz_zwIxA')" }} />
            </div>
            <span className="text-sm font-bold">Tom</span>
          </div>
          <div className="flex flex-col items-center gap-2 shrink-0">
            <div className="size-16 rounded-full border-2 border-slate-200 dark:border-slate-700 p-0.5">
              <div className="bg-cover bg-center size-full rounded-full" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCzKBWO_NXg7wVCqiroh6aM108iwWbDAkc9Eo8uQ71yHYkVDZ7I1wjJOw4jUqr5hSn0aIzSQCmSBAq_zDfDbLLTA9sZzS-abexAtItUMMykh4QAmd2aPe_dr4R9KdyakIQilPaNPdb-M2UbqyMoHo3L1lkNeWaj471VyanC1ifVyQ2CSBHMeHecp0K8QD1j2uQJ2MbgEJDx5UQjw-HhZF1ywe27J82Jomrp97Hrl2jwzWvnI3fI2Wa9VcnGgMPYPT6Ls1lq7ft_De4')" }} />
            </div>
            <span className="text-sm font-bold">Sarah</span>
          </div>
          <div className="flex flex-col items-center gap-2 shrink-0">
            <div className="size-16 rounded-full border-2 border-slate-200 dark:border-slate-700 p-0.5">
              <div className="bg-cover bg-center size-full rounded-full" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDGJDmB8VW9nLLi6S1sJI_q2FlyFZrum6xEyVfE_bLE2LRWklojm3GFOWWqWWF_k7qXgtmDcFBbdRJ1HNMvQ6zx8-CmGFBwjlAKbA-9xDaThQbuT90GjpDzfWb4p0KLbMZosGybiNawLCHuBI1b0j3jWdiBF1GZyjv4_CvxLLN8g6j4yMN3Xvub3jmIYdxeRuhhaDyAcEjK5cm_oTOQNMZNdsE5Jx82rfVzdFjhPt2c-xitzC4yTrDoUEHqtcG3TMZxgxDeFV5OUyI')" }} />
            </div>
            <span className="text-sm font-bold">James</span>
          </div>
          <div className="flex flex-col items-center gap-2 shrink-0">
            <div className="size-16 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-slate-400">add</span>
            </div>
            <span className="text-sm font-bold text-slate-400">Add</span>
          </div>
        </div>
      </div>
    </div>
  );
}
