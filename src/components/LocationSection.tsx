import { Clock, MapPin, Navigation } from 'lucide-react';
import { SITE_CONFIG, getGeneralWhatsAppUrl } from '../config/site';
import { FadeInUp, SectionHeader } from './MotionPrimitives';
import { SocialIcon } from './SocialIcon';

export function LocationSection() {
  const { location } = SITE_CONFIG;

  return (
    <section
      id="location"
      className="scroll-mt-16 border-y border-line bg-cream py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="Location"
              title="Where to Find Us"
              description={location.setupNote}
              align="left"
            />

            <FadeInUp delay={0.15} className="mt-6 space-y-5 rounded-md border border-line bg-white p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-xl font-medium text-espresso">Address</h3>
                  </div>
                  <address className="mt-1 space-y-0.5 text-sm not-italic text-charcoal">
                    {location.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-line pt-5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                <div>
                  <h3 className="font-serif text-xl font-medium text-espresso">Opening Hours</h3>
                  <p className="mt-1 text-sm text-charcoal">{location.hours}</p>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.2} className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={location.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded bg-espresso px-6 text-sm font-medium text-white transition-colors duration-200 hover:bg-charcoal"
              >
                <Navigation className="h-4 w-4" strokeWidth={1.75} />
                Get Directions
              </a>
              <a
                href={getGeneralWhatsAppUrl(location.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded border border-espresso/25 bg-white px-6 text-sm font-medium text-espresso transition-colors duration-200 hover:border-espresso"
              >
                <SocialIcon platform="whatsapp" className="h-4 w-4" />
                Ask on WhatsApp
              </a>
            </FadeInUp>
          </div>

          <FadeInUp delay={0.1}>
            <iframe
              src={location.mapEmbedUrl}
              title="Map showing AR Mall in Mota Varachha, Surat"
              width="600"
              height="450"
              className="aspect-[4/3] w-full rounded-md border border-line"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
