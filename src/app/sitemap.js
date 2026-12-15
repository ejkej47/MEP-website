import { BASE_URL, LOCALES, SITEMAP_ROUTES, languageAlternates } from '../lib/seo';

// Sve stranice na sva 3 jezika, svaka sa linkovima na svoje prevode (hreflang).
export default function sitemap() {
  return SITEMAP_ROUTES.flatMap((route) =>
    LOCALES.map((locale) => ({
      url: `${BASE_URL}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: route === '' ? 'weekly' : 'monthly',
      priority: route === '' ? 1 : route.startsWith('/politika') || route.startsWith('/uslovi') ? 0.3 : 0.8,
      alternates: { languages: languageAlternates(route) },
    }))
  );
}
