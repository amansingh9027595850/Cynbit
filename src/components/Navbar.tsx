import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  Briefcase,
  ChevronDown,
  ClipboardList,
  Compass,
  Globe,
  GraduationCap,
  Layers,
  Menu,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { CurrencyCode } from '../types';
import { CynbitLogo } from './MotionPrimitives';

interface DropdownItem {
  to: string;
  label: string;
  desc: string;
  icon: typeof Compass;
}

interface NavbarProps {
  currency: CurrencyCode;
  onChangeCurrency: (currency: CurrencyCode) => void;
  blueprintCount: number;
  onOpenNewsletter: () => void;
}

const COMPANY_ITEMS: DropdownItem[] = [
  { to: '/story', label: 'Our Story', desc: 'The vision behind Cynbit.', icon: Compass },
  { to: '/team', label: 'Our Team', desc: 'Meet the architects.', icon: Users },
  { to: '/careers', label: 'Careers', desc: 'Join the revolution.', icon: Briefcase },
  { to: '/impact', label: 'Social Impact', desc: 'Our global footprint.', icon: Globe },
];

const EXPERTISE_ITEMS: DropdownItem[] = [
  { to: '/expertise', label: 'Services Hub', desc: 'Tailored tech solutions.', icon: Sparkles },
  { to: '/scope', label: 'Scope Builder', desc: 'Live USD/INR blueprint estimator.', icon: Layers },
  { to: '/triage', label: 'Engineering Triage', desc: 'Internal lead review board.', icon: ClipboardList },
];

const BITELEVATE_ITEMS: DropdownItem[] = [
  { to: '/bitelevate', label: 'Internship Tracks', desc: '16+ hands-on remote tracks.', icon: GraduationCap },
  { to: '/careers', label: 'Apply Now', desc: 'Start your engineering sprint.', icon: Briefcase },
];

export function Navbar({
  currency,
  onChangeCurrency,
  blueprintCount,
  onOpenNewsletter,
}: NavbarProps) {
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState<'company' | 'expertise' | 'bitelevate' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const renderDropdown = (
    key: 'company' | 'expertise' | 'bitelevate',
    label: string,
    items: DropdownItem[],
    activePaths: string[],
  ) => {
    const isOpen = openMenu === key;
    const isActive = activePaths.includes(pathname);
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpenMenu(isOpen ? null : key)}
          onMouseEnter={() => setOpenMenu(key)}
          className={`inline-flex items-center gap-1 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] transition-colors ${
            isOpen || isActive ? 'text-[#0B555B]' : 'text-[#2D3538] hover:text-[#0B555B]'
          }`}
          aria-expanded={isOpen}
        >
          <span>{label}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onMouseLeave={() => setOpenMenu(null)}
              className="absolute left-1/2 top-full z-50 mt-2 w-[264px] -translate-x-1/2 rounded-[22px] border border-[#E1E6E6] bg-white p-2 shadow-[0_24px_60px_rgba(20,25,26,0.12)]"
            >
              {items.map((item) => {
                const Icon = item.icon;
                const activeItem = pathname === item.to;
                return (
                  <Link
                    key={item.to + item.label}
                    to={item.to}
                    className={`group flex items-start gap-3 rounded-[16px] px-3.5 py-3 transition-all ${
                      activeItem
                        ? 'bg-[#E8F1F1] text-[#0B555B]'
                        : 'hover:bg-[#F3F6F6] text-[#14191A]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        activeItem
                          ? 'bg-white text-[#0B555B]'
                          : 'bg-[#F1F4F4] text-[#5C6669] group-hover:bg-white group-hover:text-[#0B555B]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5 text-[13px] font-bold">
                        <span>{item.label}</span>
                        {item.to === '/triage' && (
                          <span className="rounded-full bg-[#0B555B] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                            {blueprintCount}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#6A7477]">{item.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <header
      ref={navRef}
      className={`no-print sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#E1E6E6] bg-white/95 backdrop-blur-md'
          : 'border-b border-transparent bg-[#F4F6F6]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0 transition-transform duration-200 hover:scale-[1.03]">
          <CynbitLogo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {renderDropdown('company', 'Company', COMPANY_ITEMS, ['/story', '/team', '/careers', '/impact'])}
          {renderDropdown('expertise', 'Expertise', EXPERTISE_ITEMS, ['/scope', '/expertise', '/triage'])}
          {renderDropdown('bitelevate', 'BitElevate', BITELEVATE_ITEMS, ['/bitelevate'])}
          <Link
            to="/blog"
            className={`text-[12px] font-semibold uppercase tracking-[0.08em] transition-colors ${
              pathname === '/blog' ? 'text-[#0B555B]' : 'text-[#2D3538] hover:text-[#0B555B]'
            }`}
          >
            Blog
          </Link>
          <Link
            to="/contact"
            className={`text-[12px] font-semibold uppercase tracking-[0.08em] transition-colors ${
              pathname === '/contact' ? 'text-[#0B555B]' : 'text-[#2D3538] hover:text-[#0B555B]'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <div
            className="inline-flex items-center rounded-full border border-[#D4DCDC] bg-white p-0.5 font-mono text-[11px]"
            role="group"
            aria-label="Currency selector"
          >
            {(['USD', 'INR'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeCurrency(code)}
                className={`rounded-full px-2.5 py-1 transition-all duration-200 tabular-nums ${
                  currency === code
                    ? 'bg-[#0B555B] font-semibold text-white'
                    : 'text-[#5C6669] hover:text-[#14191A]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenNewsletter}
            className="hidden rounded-full bg-[#0B555B] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#073D42] sm:inline-flex"
          >
            Join Us
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-full border border-[#DCE3E3] bg-white p-2 text-[#14191A] lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Smooth Framer Motion scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#0B555B] via-[#2E8B93] to-[#8F6309]"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#E1E6E6] bg-white lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2 px-4 py-4">
              {[
                { to: '/', label: 'Home' },
                { to: '/scope', label: 'Scope Builder' },
                { to: '/triage', label: `Triage (${blueprintCount})` },
                { to: '/story', label: 'Our Story' },
                { to: '/team', label: 'Our Team' },
                { to: '/careers', label: 'Careers' },
                { to: '/impact', label: 'Social Impact' },
                { to: '/expertise', label: 'Expertise' },
                { to: '/bitelevate', label: 'BitElevate' },
                { to: '/blog', label: 'Blog' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`rounded-xl px-3 py-2 text-[13px] font-semibold ${
                    pathname === link.to ? 'bg-[#E8F1F1] text-[#0B555B]' : 'bg-[#F4F6F6] text-[#14191A]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
