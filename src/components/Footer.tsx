import { Phone } from 'lucide-react';
import { FOOTER_EXTRA_LINKS, NAV_ITEMS } from '../data/navigation';
import { SITE_CONFIG, getGeneralWhatsAppUrl } from '../config/site';
import { BrandLogo } from './BrandLogo';
import { SocialIcon } from './SocialIcon';

const linkClass =
  'flex min-h-[44px] items-center gap-3 text-sm text-charcoal transition-colors hover:text-espresso';

export function Footer() {
  const year = new Date().getFullYear();
  const links = [...NAV_ITEMS, ...FOOTER_EXTRA_LINKS];

  return (
    <footer className="border-t border-line bg-cream">
      {/* Extra bottom padding on mobile keeps content clear of the sticky order bar */}
      <div className="mx-auto max-w-7xl px-5 pb-28 pt-12 sm:px-6 md:py-16 lg:px-10">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-12 md:gap-10">
          <div className="sm:col-span-2 md:col-span-5">
            <a href="#top" className="inline-flex">
              <BrandLogo className="h-28 w-auto sm:h-32" />
            </a>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-charcoal">
              {SITE_CONFIG.shortDescription}
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-gold-deep">
              Explore
            </h2>
            <ul className="mt-2">
              {links.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-gold-deep">
              Contact
            </h2>
            <ul className="mt-2">
              <li>
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <SocialIcon platform="whatsapp" className="h-4 w-4 shrink-0" />
                  WhatsApp: {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.contact.phoneHref} className={linkClass}>
                  <Phone className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} />
                  Call: {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <SocialIcon platform="instagram" className="h-4 w-4 shrink-0" />
                  <span className="min-w-0">
                    {SITE_CONFIG.instagram.handle}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-charcoal sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span suppressHydrationWarning>{year}</span> {SITE_CONFIG.brandName}. All rights
            reserved.
            {SITE_CONFIG.fssaiNumber && (
              <span className="ml-2 text-charcoal/80">· FSSAI Reg. {SITE_CONFIG.fssaiNumber}</span>
            )}
          </p>
          <p className="text-charcoal/70">{SITE_CONFIG.location.addressLines.join(', ')}</p>
        </div>
      </div>
    </footer>
  );
}
