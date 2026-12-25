import type { AppTab } from '../types/bharatprep';

interface TopHeaderProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  streakDays: number;
}

const NAV_ITEMS: { id: AppTab; label: string }[] = [
  { id: 'explore', label: 'Explore' },
  { id: 'mocks', label: 'Mock Tests' },
  { id: 'library', label: 'Library' },
  { id: 'profile', label: 'Profile' },
];

export function TopHeader({ activeTab, onSelectTab, streakDays }: TopHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline">
      <div className="max-w-md md:max-w-5xl mx-auto px-page-margin md:px-gutter-lg h-14 grid grid-cols-3 md:flex md:items-center md:justify-between md:gap-8 items-center">
        {/* Left: Mobile study profile icon button / Desktop Wordmark */}
        <div className="flex items-center justify-start md:hidden">
          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            aria-label="Open study profile"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-card text-on-surface border border-outline transition-colors duration-100 ease-out hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              menu_book
            </span>
          </button>
        </div>

        {/* Brand Title */}
        <div className="flex items-center justify-center md:justify-start shrink-0">
          <button
            type="button"
            onClick={() => onSelectTab('explore')}
            className="font-headline text-headline-md text-primary tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            BharatPrep
          </button>
        </div>

        {/* Desktop Nav Links */}
        <nav aria-label="Desktop primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1 font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-100 ease-out border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? 'text-primary border-primary'
                    : 'text-on-surface-variant border-transparent hover:text-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Streak chip */}
        <div className="flex items-center justify-end shrink-0">
          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            aria-label={`${streakDays} day study streak`}
            className="inline-flex items-center gap-gutter-xs rounded-full bg-secondary-container text-on-secondary-container px-2.5 py-1.5 font-label text-label-sm transition-opacity duration-100 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
          >
            <span
              className="material-symbols-outlined material-symbols-filled text-body-md"
              aria-hidden="true"
            >
              local_fire_department
            </span>
            <span className="tabular-nums">{streakDays}d</span>
          </button>
        </div>
      </div>
    </header>
  );
}
