export const siteUrl = 'https://portfolio-2026-dusky-one.vercel.app';
export const locales = ['en', 'ar'];

export function pageMetadata(locale, page = '') {
  const arabic = locale === 'ar';
  const labels = arabic
    ? { '': 'إبراهيم الكبسي — مصمم مواقع إبداعي ومطور بمساعدة الذكاء الاصطناعي', work: 'أعمال مختارة', about: 'من أنا', contact: 'تواصل معي' }
    : { '': 'Ibrahim Alkabsi — Creative Web Designer & AI-Assisted Developer', work: 'Selected Work', about: 'About Ibrahim', contact: 'Contact Ibrahim' };
  const descriptions = arabic
    ? { '': 'أحوّل أفكار الأعمال إلى تجارب رقمية متقنة — من الفكرة والتصميم البصري وكتابة المحتوى، إلى بناء المواقع بمساعدة الذكاء الاصطناعي ونشرها.', work: 'استكشف مواقع الأعمال التي صممها إبراهيم، ومتاجر سلة، وأعمال الإنتاج البصري التجاري.', about: 'تعرف على إبراهيم الكبسي، مصمم مواقع إبداعي ومطور بمساعدة الذكاء الاصطناعي متخصص في تصميم المواقع ومتاجر سلة والإنتاج البصري.', contact: 'تواصل مع إبراهيم الكبسي لمشاريع تصميم وبناء المواقع عن بُعد، ومتاجر سلة، والإنتاج البصري.' }
    : { '': 'I turn business ideas into polished digital experiences — handling everything from concept and visual design to copywriting, AI-assisted website development, and deployment.', work: 'Explore Ibrahim’s business websites, Salla storefronts, and commercial visual production.', about: 'Discover Ibrahim Alkabsi — Creative Web Designer & AI-Assisted Developer working across web design, Salla storefronts, and commercial visuals.', contact: 'Contact Ibrahim Alkabsi for remote website projects, agency partnerships, Salla storefronts, and commercial visuals.' };
  const suffix = page ? `/${page}` : '';
  const canonical = `${siteUrl}/${locale}${suffix}`;
  return {
    title: labels[page], description: descriptions[page],
    alternates: { canonical, languages: { en: `${siteUrl}/en${suffix}`, ar: `${siteUrl}/ar${suffix}`, 'x-default': `${siteUrl}/en${suffix}` } },
    openGraph: { title: labels[page], description: descriptions[page], url: canonical, siteName: 'Ibrahim Alkabsi', type: 'website', locale: arabic ? 'ar_SA' : 'en_US', alternateLocale: arabic ? 'en_US' : 'ar_SA', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: arabic ? 'إبراهيم الكبسي — مصمم مواقع إبداعي ومطور بمساعدة الذكاء الاصطناعي' : 'Ibrahim Alkabsi — Creative Web Designer & AI-Assisted Developer' }] },
    twitter: { card: 'summary_large_image', title: labels[page], description: descriptions[page], images: ['/opengraph-image'] },
  };
}
