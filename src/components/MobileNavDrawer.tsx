import { motion } from 'framer-motion';
import { ArrowUpRight, Moon, Sun } from '@phosphor-icons/react';
import type { ThemeMode, ViewRoute } from '../App';

export function MobileNavDrawer({
  isOpen,
  onClose,
  activePage,
  onSelectPage,
  onLaunchApp,
  theme,
  onToggleTheme,
}: {
  isOpen: boolean;
  onClose: () => void;
  activePage: string;
  onSelectPage: (page: ViewRoute) => void;
  onLaunchApp: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}) {
  if (!isOpen) return null;

  const links: Array<{ id: ViewRoute; label: string }> = [
    { id: 'home', label: 'Overview' },
    { id: 'features', label: 'Architecture' },
    { id: 'benchmarks', label: 'Stress lab' },
    { id: 'docs', label: 'Docs' },
  ];

  return (
    <div className="fixed inset-0 z-40 bg-[var(--surface-primary)]/95 backdrop-blur-xl h-[100dvh] flex flex-col p-6 pt-24 md:hidden">
      <nav className="flex flex-col gap-2">
        {links.map((link, idx) => {
          const isActive = activePage === link.id;
          return (
            <motion.button
              key={link.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => {
                onSelectPage(link.id);
                onClose();
              }}
              className={`text-left title-1 py-3 px-4 rounded-xl border transition cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--border-action-primary)] ${
                isActive
                  ? 'bg-[var(--action-primary)] border-[var(--border-action-primary)] text-[var(--action-primary-text)] font-semibold'
                  : 'bg-transparent border-transparent text-[var(--text-tertiary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {link.label}
            </motion.button>
          );
        })}
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.3,
          delay: links.length * 0.06,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mt-8 pt-8 border-t border-[var(--border-subtle)] flex flex-col gap-3"
      >
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle color theme"
          className="w-full py-2.5 px-3 rounded-xl bg-[var(--surface-primary-subtle)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] button-md font-medium active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] transition flex items-center justify-between cursor-pointer"
        >
          <span>{theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}</span>
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-[var(--accent-primary)]" />
          ) : (
            <Moon className="w-4 h-4 text-[var(--accent-primary)]" />
          )}
        </button>

        <button
          onClick={() => {
            onLaunchApp();
            onClose();
          }}
          className="w-full py-2 px-3 rounded-xl bg-[var(--accent-primary)] text-[var(--action-primary-text)] button-md font-semibold hover:bg-[var(--accent-hover)] active:bg-[var(--action-primary-click)] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] transition flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
        >
          Open studio app <ArrowUpRight className="w-4 h-4 text-[var(--action-primary-text)]" />
        </button>
      </motion.div>
    </div>
  );
}
