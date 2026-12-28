import type { Language } from '../types/exam';
import { UI } from '../data/translations';

interface TopBarProps {
  lang: Language;
  isAuthenticated: boolean;
  hasStudentProfile: boolean;
  isOwner: boolean;
  onChangeLang: (lang: Language) => void;
  onGoSetup: () => void;
  onOpenAdmin: () => void;
  onLogout: () => void;
}

export function TopBar({
  lang,
  isAuthenticated,
  hasStudentProfile,
  isOwner,
  onChangeLang,
  onGoSetup,
  onOpenAdmin,
  onLogout,
}: TopBarProps) {
  const t = UI[lang];

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#12243a] text-white">
      <div className="mx-auto flex max-w-[1140px] items-center justify-between gap-3 px-4 py-3.5 md:gap-8 md:px-6">
        <button
          type="button"
          onClick={onGoSetup}
          className="cursor-pointer whitespace-nowrap shrink-0 text-lg font-extrabold tracking-tight text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dff7ed]"
        >
          {t.appName}
        </button>

        {isAuthenticated ? (
          <nav
            aria-label={t.navPrimaryAria}
            className="hidden items-center gap-6 text-sm font-medium text-[#d4dfee] md:flex"
          >
            {hasStudentProfile && (
              <>
                <a
                  href="#setup"
                  onClick={(e) => {
                    e.preventDefault();
                    onGoSetup();
                    requestAnimationFrame(() => {
                      document.getElementById('setup')?.scrollIntoView({ behavior: 'smooth' });
                    });
                  }}
                  className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  {t.navSetup}
                </a>
                <a
                  href="#history"
                  onClick={(e) => {
                    e.preventDefault();
                    onGoSetup();
                    requestAnimationFrame(() => {
                      document.getElementById('history')?.scrollIntoView({ behavior: 'smooth' });
                    });
                  }}
                  className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  {t.navHistory}
                </a>
              </>
            )}
            {isOwner && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="cursor-pointer whitespace-nowrap shrink-0 text-sm font-semibold text-[#dff7ed] transition-colors hover:text-white hover:underline underline-offset-4"
              >
                {t.adminButton}
              </button>
            )}
          </nav>
        ) : (
          <div className="hidden md:block" aria-hidden="true" />
        )}

        <div className="flex shrink-0 items-center gap-2">
          <label htmlFor="language-select" className="sr-only">
            {t.languageAria}
          </label>
          <select
            id="language-select"
            value={lang}
            onChange={(e) => onChangeLang(e.target.value as Language)}
            aria-label={t.languageAria}
            className="cursor-pointer whitespace-nowrap rounded-lg border border-white/25 bg-[#1d3450] px-2.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#274366] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dff7ed] sm:px-3 sm:text-sm"
          >
            <option value="en">English</option>
            <option value="am">አማርኛ</option>
          </select>

          {isAuthenticated && (
            <>
              {isOwner && (
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg border border-white/20 bg-[#1d3450] px-2.5 py-2 text-xs font-semibold text-[#dff7ed] transition-colors hover:bg-[#274366] md:hidden"
                >
                  {t.adminButton}
                </button>
              )}
              <button
                type="button"
                onClick={onLogout}
                className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-[#dff7ed] px-3 py-2 text-xs font-bold text-[#12243a] transition-colors hover:bg-white sm:px-3.5 sm:text-sm"
              >
                {t.logoutButton}
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
