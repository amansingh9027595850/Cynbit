import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CynbitLogo } from './MotionPrimitives';

interface FooterProps {
  onOpenNewsletter: () => void;
}

const EXPLORE_LINKS = [
  { to: '/story', label: 'About Us' },
  { to: '/team', label: 'Core Team' },
  { to: '/expertise', label: 'Our Services' },
  { to: '/scope', label: 'Scope Builder' },
  { to: '/', label: 'Product Suite' },
  { to: '/bitelevate', label: 'Student Internship' },
];

const IMPACT_LINKS = [
  { to: '/impact', label: 'Social Initiatives' },
  { to: '/blog', label: 'Expert Blog' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact Support' },
];

export function Footer({ onOpenNewsletter }: FooterProps) {
  return (
    <footer className="no-print mt-14 border-t border-[#E1E6E6] bg-white">
      <div className="mx-auto max-w-[1320px] px-4 pt-14 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand, Social & Contact */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block transition-transform hover:scale-[1.03]">
              <CynbitLogo />
            </Link>

            <div className="mt-6 flex items-center gap-3 text-[#4C5659]">
              {[
                { label: 'LinkedIn', short: 'in', href: 'https://www.linkedin.com/' },
                { label: 'Instagram', short: 'ig', href: 'https://www.instagram.com/' },
                { label: 'Facebook', short: 'f', href: 'https://www.facebook.com/' },
                { label: 'X', short: '𝕏', href: 'https://x.com/' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="bento-lift flex h-9 w-9 items-center justify-center rounded-full border border-[#E1E6E6] bg-[#F7F9F9] font-display text-[13px] font-bold text-[#394245] hover:border-[#0B555B] hover:bg-[#E8F1F1] hover:text-[#0B555B]"
                >
                  {social.short}
                </a>
              ))}
            </div>

            <div className="mt-7 space-y-3 border-t border-[#EEF1F1] pt-6 text-[14px] text-[#394245]">
              <a
                href="mailto:opportunities@cynbit.in"
                className="group flex items-center gap-3 hover:text-[#0B555B]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8F1F1] text-[#0B555B] transition-transform group-hover:scale-105">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="font-medium">opportunities@cynbit.in</span>
              </a>

              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8F1F1] text-[#0B555B]">
                  <Phone className="h-4 w-4" />
                </span>
                <div className="space-y-1 font-mono text-[13px] text-[#394245] tabular-nums">
                  <a href="tel:+918947962667" className="block hover:text-[#0B555B]">
                    +91 89479 62667
                  </a>
                  <a href="tel:+917891209777" className="block hover:text-[#0B555B]">
                    +91 78912 09777
                  </a>
                  <a href="tel:+918302337367" className="block hover:text-[#0B555B]">
                    +91 83023 37367
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Explore */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[#0B555B]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-[14px] text-[#394245]">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="inline-block transition-all hover:translate-x-1 hover:text-[#0B555B]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Impact */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[#0B555B]">
              Impact
            </h3>
            <ul className="mt-5 space-y-3 text-[14px] text-[#394245]">
              {IMPACT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="inline-block transition-all hover:translate-x-1 hover:text-[#0B555B]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Stay Connected Card + Headquarters */}
          <div className="space-y-4 lg:col-span-4">
            <h3 className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[#0B555B]">
              Stay Connected
            </h3>

            <div className="bento-lift rounded-[24px] border border-[#E6EBEB] bg-[#F7F9F9] p-6">
              <h4 className="font-display text-[19px] font-bold text-[#14191A]">
                Subscribe to our Briefing
              </h4>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-[#5C6669]">
                Join 25k+ architects receiving our weekly technical and strategic deep-dives.
              </p>
              <button
                type="button"
                onClick={onOpenNewsletter}
                className="bento-lift mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B555B] px-5 py-3.5 text-[12px] font-bold uppercase tracking-[0.09em] text-white hover:bg-[#073D42]"
              >
                <span>Join the Newsletter</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-[20px] border border-[#DCE8E8] bg-[#EBF3F3] px-5 py-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#0B555B]" />
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0B555B]">
                    Headquarters
                  </p>
                  <p className="mt-0.5 text-[13px] font-semibold text-[#14191A]">
                    32/115 Pratap Nagar, Jaipur
                  </p>
                  <p className="text-[12px] text-[#5C6669]">Rajasthan, 302033</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#EEF1F1] pt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-[#7A8487] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 CYNBIT TECHNOLOGIES. ENGINEERED FOR OPTIMISM.</p>
          <div className="flex items-center gap-5">
            <Link to="/story" className="hover:text-[#0B555B]">
              Terms
            </Link>
            <Link to="/impact" className="hover:text-[#0B555B]">
              Cookies
            </Link>
            <Link to="/scope" className="hover:text-[#0B555B]">
              Navigation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
