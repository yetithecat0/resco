'use client';

export default function TopAppBar() {
  return (
    <header className="fixed top-0 right-0 left-64 z-50 flex justify-between items-center px-8 h-16 bg-surface dark:bg-slate-950">
      <div className="flex items-center gap-4">
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant">
            search
          </span>
          <input
            className="pl-10 pr-4 py-1.5 bg-surface-container-low border-none rounded-md text-sm w-64 focus:ring-2 focus:ring-secondary/50"
            placeholder="Buscar información..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-bright transition-colors text-on-surface-variant">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-bright transition-colors text-on-surface-variant">
            <span className="material-symbols-outlined">apps</span>
          </button>
        </div>
        <div className="h-8 w-[1px] bg-outline-variant/20"></div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-bold leading-tight">Carlos Mendoza</p>
            <p className="text-[0.6875rem] text-on-surface-variant tracking-wider uppercase font-semibold">
              Torre 04 - 103
            </p>
          </div>
          <img
            alt="Perfil del usuario"
            className="w-10 h-10 rounded-full object-cover border-2 border-surface-container-high"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrp9Oo2BWhZ96etC1StVp7XTFv8y24dJxcoy1zPMsDdy0Te11B9Ixr--MCgPCHkyiJxs796URLvj5aml8_qRzTvL-At0tsssjQ9hS6u3XpUoNMhzAImMDq9umnYClWWZOtjfSm-fHmqzlSg-m_QLX8AaV113pQrBkASW_4fo5RzdTCAE7EQ3brhnqSj895Qb6_SNjbGMDvScBCiMpOZhEkgph2gBeEGVFatAYyGmx5DTE9xSXJorO1YJ7cUErrDb7pZGoUjtFI4Xg"
          />
        </div>
      </div>
    </header>
  );
}