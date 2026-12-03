import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { AnimatePresence, m } from 'framer-motion';
import { navSections, profile } from '../data/profile';
import { useScrollSpy } from '../hooks/useScrollSpy';
import ThemeToggle from './ThemeToggle';
import { DownloadIcon, MenuIcon, XIcon } from './Icons';

const sectionIds = navSections.map((section) => section.id);

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const activeId = useScrollSpy(sectionIds, isHome);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Tutup menu mobile saat pindah halaman
  useEffect(() => setIsMenuOpen(false), [pathname]);

  const linkClass = (id) =>
    `relative isolate rounded-full px-3 py-2 text-sm font-medium transition-colors ${
      activeId === id
        ? 'text-zinc-900 dark:text-white'
        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen
          ? 'border-b border-zinc-200/80 bg-white/75 backdrop-blur-lg dark:border-zinc-800/80 dark:bg-zinc-950/75'
          : 'border-b border-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only rounded-md bg-accent-600 px-4 py-2 text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Lewati ke konten utama
      </a>

      <nav className="container-page flex h-16 items-center justify-between" aria-label="Navigasi utama">
        <Link to="/" className="font-heading text-lg font-bold" aria-label={`${profile.name}, ke beranda`}>
          {profile.shortName}
          <span className="text-accent-600 dark:text-accent-400">.</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navSections.map((section) => (
            <li key={section.id}>
              <Link
                to={{ pathname: '/', hash: `#${section.id}` }}
                className={linkClass(section.id)}
                aria-current={activeId === section.id ? 'true' : undefined}
              >
                {activeId === section.id && (
                  <m.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-zinc-100 dark:bg-zinc-800"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                {section.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={profile.cvUrl} download={profile.cvFileName} className="btn btn-primary hidden !py-2 sm:inline-flex">
            <DownloadIcon className="size-4" /> CV
          </a>
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="grid size-10 place-items-center rounded-full border border-zinc-200 md:hidden dark:border-zinc-800"
            aria-label={isMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <m.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden md:hidden"
          >
            <ul className="container-page flex flex-col gap-1 pb-5">
              {navSections.map((section) => (
                <li key={section.id}>
                  <Link
                    to={{ pathname: '/', hash: `#${section.id}` }}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-base font-medium ${
                      activeId === section.id ? 'bg-zinc-100 dark:bg-zinc-800' : ''
                    }`}
                  >
                    {section.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2">
                <a href={profile.cvUrl} download={profile.cvFileName} className="btn btn-primary w-full">
                  <DownloadIcon className="size-4" /> Unduh CV
                </a>
              </li>
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
