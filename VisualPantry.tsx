import React, { useState } from 'react';

const PANTRY_ITEMS = [
  { id: 1, name: 'Milk', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQB-lQ7rt9acRn7cjVhFkZBKzbJR05iaFaOwdqtn8IPTwTK6LgVVfNmYBkFSUuT__9w-wxS1PWpv178Ii5YFaiwOkjfXiIoIYfIvoKD82g08oOKcTyeR7XmzJF7MzhrSzY_gyYKZeyH2ZO6HSJxXnySElQ4hnPZY7lS3oBG7n34GCeHW0wv777sahN4G-SGdYd0wJmdMEaXCdcjxbCN7fAndLvMyataGPM-LFjAyN0t2DIfNgq3sybgvLiqC0Dl68gHG04CcCsy1o' },
  { id: 2, name: 'Bread', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgj7JdWLfPRtuwgg4XAFRoyNsYO1prc0qrTvYjr4TXrjMFYQ4qLg4ds8I9SSI6B9XD0PwAmKp5MnGTeCN94gjPwU-sT31RmUAbO6_aqMSK87IxQ_SLtxhiAhc89kj-bJVZKBvttFyFMINdbdOPvsKQG3kCHEhqAIOzZxXloxSIEBePq9fQE7gWTAwxFVWAxxuK4PeV9D2rItCB1v6H85PCb3TAnaa5gtWq5tvEEjZ9NTSOqcuhBRsnxYpsb0EZDu_UDTS-7DF9Qgs' },
  { id: 3, name: 'Eggs', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnRXbJVATK8YUiNhou_0AQ-Sgw1zZXpVVXKe00nf4ayflwjJKhDx8hOSVEdXu-EQ-k28j0aKmjf9jfSRArRWOVqr6yj9HzxxmCZ9U2m319I8oXPjSenjbfV-WXOnsmx0PEpYkA2YfIl9zy5YvuKZg2qyRopU_BriTP-f8r7NqB2mrsT9CNrJUkmElt4sKXRIfYqzi286IVmdCPsxcDPPVvoLL6nDtPjn09lgG_WKyBEnynJ_relFi-kH1m-_62vY5Q3pboMRajHxM' },
  { id: 4, name: 'Apples', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUfyPM6WUxpvivMhO32LB0RDvdO-kBVyK8_Me_zh9oxJ7IXS5jqrfrtw5JhTuWnnijopJ4BKd9RzVHVPTB2fmRBne5K24Rci7fUUctLTpYeJgNWt-6B103nQfBc20TRl7N-x_y2HLcGHCoRjDgbfsNpu9bB-sL6na9Cs7aS0ssva2KlNcG1otXVP2Fh6IJGIfKwTQXeYAymUFgycOHPJQxgIPqHH1xfDGjrJQTzJ2N7iBrVTx8eNDsWDud4_3qL7a7OwkflXvYLhk' },
  { id: 5, name: 'Bananas', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnZMuVMlU3md8GWUu1nQFt0Mggc1EUo7W7O4uGySpT5GIJx0qUh5WwhIoaqcwPooZ-YGG7VttCOuXo1-Z06kZ0MxNVoOhzOM_PTkD0o-T-b3DcsGzWDIIdxX7Y6Scj4nvGpQIRFKpu_CT4HoJWgEB3j4X9xzUktXqg40agcD0MZqRPMJCTAlXMyz0Mr0JjtW99yP1AeQCyoBy-K8BbaD2rzk6jofgDi6TM_Y--tawbBssgj0z3jBPozkTsGx2xXxhryiPp7Wh6dIw' },
  { id: 6, name: 'Coffee', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMdi-x4KTaOHkOm9cDMkFh298jCVNGPQ2fcDd8rWNJk3JzIqN-qOJIoRJY6zKyYtV5kN_c2w0DcMsO4sT8ggCuTc9VXE1_tQhJyf56eKkErVBv_TBO1PQ-zsuoCuhNeu2vv0w8B7Eg8izez-abDzjWXzvO7QlmTrJ9CdfQ5wSFWOTUPrOmj6R09Hi_CWjt2lCzL3sUachNS4LGLSR0S0tQ6nbiskhXWOnIdHX-o0bVIiXTdYDMV5qs3XLgVP4rWj7WVq4AvQhBZ7g' },
];

export default function VisualPantry() {
  const [counts, setCounts] = useState<Record<number, number>>({
    1: 1,
    3: 1,
    4: 6,
    6: 1
  });

  const updateCount = (id: number, delta: number) => {
    setCounts(prev => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta)
    }));
  };

  return (
    <div className="relative flex min-h-screen w-full max-w-md mx-auto flex-col bg-background-light dark:bg-background-dark shadow-2xl overflow-x-hidden border-x border-slate-200 dark:border-slate-800">
      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center bg-white dark:bg-slate-900 p-6 pb-4 justify-between border-b border-primary/10">
        <div className="text-primary flex size-12 shrink-0 items-center justify-center bg-primary/10 rounded-full">
          <span className="material-symbols-outlined">arrow_back</span>
        </div>
        <h1 className="text-slate-900 dark:text-slate-100 text-2xl font-bold leading-tight tracking-tight flex-1 text-center px-2">My Pantry</h1>
        <div className="size-12"></div>
      </div>

      {/* Intro Text */}
      <div className="px-6 pt-8 pb-2">
        <h2 className="text-slate-900 dark:text-slate-100 text-3xl font-bold leading-tight">Items I Need</h2>
        <p className="text-slate-600 dark:text-slate-400 text-lg mt-1 font-medium">Tap the items you want the family to bring.</p>
      </div>

      {/* Grid of High-Quality Photo Cards */}
      <div className="grid grid-cols-2 gap-5 p-6 mb-48">
        {PANTRY_ITEMS.map(item => (
          <div key={item.id} className="flex flex-col gap-4 bg-white dark:bg-slate-800 p-3 rounded-xl shadow-sm border border-primary/5">
            <div 
              className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg overflow-hidden relative"
              style={{ backgroundImage: `url("${item.image}")` }}
            />
            <div className="flex flex-col gap-2">
              <p className="text-slate-900 dark:text-slate-100 text-xl font-bold">{item.name}</p>
              <div className="flex items-center justify-between mt-1">
                <button 
                  onClick={() => updateCount(item.id, -1)}
                  className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary border-2 border-primary/20"
                >
                  <span className="material-symbols-outlined text-2xl">remove</span>
                </button>
                <span className="text-2xl font-bold text-slate-800 dark:text-slate-200">{counts[item.id] || 0}</span>
                <button 
                  onClick={() => updateCount(item.id, 1)}
                  className="flex size-10 items-center justify-center rounded-full bg-primary text-white"
                >
                  <span className="material-symbols-outlined text-2xl">add</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Sticky Bottom Action Area */}
      <div className="fixed bottom-24 left-0 right-0 z-20 flex flex-col items-center bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-6 border-t border-primary/10 max-w-md mx-auto">
        <button className="flex w-full cursor-pointer items-center justify-center gap-4 rounded-xl h-20 px-5 bg-primary text-white text-2xl font-bold leading-normal tracking-wide shadow-lg active:scale-95 transition-transform">
          <span className="material-symbols-outlined text-3xl">volunteer_activism</span>
          <span className="truncate">Tell Family</span>
        </button>
      </div>
    </div>
  );
}
