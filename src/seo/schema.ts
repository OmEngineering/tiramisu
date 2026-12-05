import { SEO } from '../config/seo';
import { SITE_CONFIG } from '../config/site';
import { FAQ_ITEMS } from '../data/faq';
import { HERO_IMAGE } from '../data/images';
import { PRODUCTS } from '../data/products';

/**
 * schema.org structured data (JSON-LD), generated from the same config/data
 * files that drive the visible page so the two can never drift apart.
 *
 * Uses Bakery (a Google-supported LocalBusiness/FoodEstablishment subtype) +
 * Menu -> MenuSection -> MenuItem rather than homepage Product snippets, because
 * Google Product snippets are intended for single-product URLs and warn when
 * reviews/ratings are omitted.
 *
 * Deliberately NOT included (no confirmed data):
 * aggregateRating / reviews, opening hours, or geo coordinates.
 */
export function buildSchemaGraph(siteUrl: string) {
  const { brandName, contact, location, instagram, currencySymbol } = SITE_CONFIG;
  const telephone = contact.phoneHref.replace('tel:', '');
  const imageUrl = (name: string) => `${siteUrl}images/${name}.jpg`;

  const orgId = `${siteUrl}#organization`;
  const businessId = `${siteUrl}#business`;
  const websiteId = `${siteUrl}#website`;

  const prices = PRODUCTS.map((p) => p.price);
  const priceRange = `${currencySymbol}${Math.min(...prices)}–${currencySymbol}${Math.max(...prices)}`;

  const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: siteUrl,
    name: brandName,
    description: SEO.description,
    inLanguage: SEO.language,
    publisher: { '@id': orgId },
  };

  const organization = {
    '@type': 'Organization',
    '@id': orgId,
    name: brandName,
    url: siteUrl,
    logo: `${siteUrl}icon-512.png`,
    description: SEO.description,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone,
      contactType: 'customer service',
      availableLanguage: 'English',
    },
    ...(instagram.isTemporary ? {} : { sameAs: [instagram.url] }),
  };

  const menu = {
    '@type': 'Menu',
    '@id': `${siteUrl}#menu`,
    name: 'Homemade Vegetarian Tiramisu Menu',
    url: `${siteUrl}#menu`,
    inLanguage: SEO.language,
    hasMenuSection: [
      {
        '@type': 'MenuSection',
        name: 'Homemade Vegetarian Tiramisu',
        hasMenuItem: PRODUCTS.map((p) => ({
          '@type': 'MenuItem',
          '@id': `${siteUrl}#${p.id}`,
          name: p.name,
          description: `Homemade vegetarian ${p.name}. ${p.description}`,
          image: imageUrl(p.image),
          url: `${siteUrl}#${p.id}`,
          suitableForDiet: 'https://schema.org/VegetarianDiet',
          offers: {
            '@type': 'Offer',
            url: `${siteUrl}#${p.id}`,
            price: String(p.price),
            priceCurrency: 'INR',
            seller: { '@id': businessId },
          },
        })),
      },
    ],
  };

  const business = {
    '@type': 'Bakery',
    '@id': businessId,
    name: brandName,
    description: SEO.description,
    url: siteUrl,
    image: imageUrl(HERO_IMAGE.name),
    logo: `${siteUrl}icon-512.png`,
    telephone,
    priceRange,
    servesCuisine: ['Italian-inspired', 'Desserts'],
    address: { '@type': 'PostalAddress', ...location.postalAddress },
    areaServed: { '@type': 'Country', name: 'India' },
    parentOrganization: { '@id': orgId },
    hasMenu: menu,
  };

  const faq = {
    '@type': 'FAQPage',
    '@id': `${siteUrl}#faq-page`,
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [website, organization, business, faq],
  };
}
