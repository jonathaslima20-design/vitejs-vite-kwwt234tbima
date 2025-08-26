/**
 * Utility functions for managing dynamic meta tags for social media previews
 */

export interface MetaTagsConfig {
  title: string;
  description: string;
  image: string;
  url: string;
  type?: string;
}

/**
 * Updates meta tags dynamically for social media previews
 */
export function updateMetaTags(config: MetaTagsConfig) {
  // Update page title
  document.title = config.title;

  // Update or create meta tags
  updateMetaTag('description', config.description);
  updateMetaTag('og:title', config.title, 'property');
  updateMetaTag('og:description', config.description, 'property');
  updateMetaTag('og:image', config.image, 'property');
  updateMetaTag('og:url', config.url, 'property');
  updateMetaTag('og:type', config.type || 'website', 'property');
  
  // Twitter Card tags for better compatibility
  updateMetaTag('twitter:card', 'summary_large_image', 'name');
  updateMetaTag('twitter:title', config.title, 'name');
  updateMetaTag('twitter:description', config.description, 'name');
  updateMetaTag('twitter:image', config.image, 'name');
}

/**
 * Helper function to update or create a meta tag
 */
function updateMetaTag(name: string, content: string, attribute: 'name' | 'property' = 'name') {
  let element = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;
  
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  
  element.setAttribute('content', content);
}

/**
 * Updates favicon dynamically
 */
export function updateFavicon(iconUrl: string) {
  // Remove existing favicon links
  const existingIcons = document.querySelectorAll('link[rel*="icon"]');
  existingIcons.forEach(icon => icon.remove());

  // Add new favicon
  const link = document.createElement('link');
  link.rel = 'icon';
  link.type = 'image/png';
  link.href = iconUrl;
  document.head.appendChild(link);

  // Add apple touch icon
  const appleLink = document.createElement('link');
  appleLink.rel = 'apple-touch-icon';
  appleLink.href = iconUrl;
  document.head.appendChild(appleLink);
}

/**
 * Resets meta tags to default VitrineTurbo values
 */
export function resetMetaTags() {
  const defaultConfig: MetaTagsConfig = {
    title: 'VitrineTurbo - Sua Vitrine Digital',
    description: 'VitrineTurbo - Sua Vitrine Digital',
    image: 'https://ikvwygqmlqhsyqmpgaoz.supabase.co/storage/v1/object/public/public/logos/flat-icon-vitrine.png.png',
    url: window.location.origin,
    type: 'website'
  };

  updateMetaTags(defaultConfig);
  
  // Reset favicon to default
  updateFavicon('https://ikvwygqmlqhsyqmpgaoz.supabase.co/storage/v1/object/public/public/logos/flat-icon-vitrine.png.png');
}

/**
 * Generates meta tags config for corretor page
 */
export function getCorretorMetaTags(corretor: any): MetaTagsConfig {
  const title = `${corretor.name} | VitrineTurbo`;
  const description = corretor.bio || `Confira os produtos de ${corretor.name} na VitrineTurbo`;
  const image = corretor.avatar_url || 'https://ikvwygqmlqhsyqmpgaoz.supabase.co/storage/v1/object/public/public/logos/flat-icon-vitrine.png.png';
  const url = `${window.location.origin}/${corretor.slug}`;

  return {
    title,
    description,
    image,
    url,
    type: 'profile'
  };
}

/**
 * Generates meta tags config for product page
 */
export function getProductMetaTags(product: any, corretor: any): MetaTagsConfig {
  const title = `${product.title} - ${corretor.name} | VitrineTurbo`;
  const description = product.short_description || product.description?.substring(0, 160) || `${product.title} - Confira este produto na vitrine de ${corretor.name}`;
  const image = product.featured_image_url || corretor.avatar_url || 'https://ikvwygqmlqhsyqmpgaoz.supabase.co/storage/v1/object/public/public/logos/flat-icon-vitrine.png.png';
  const url = `${window.location.origin}/${corretor.slug}/produtos/${product.id}`;

  return {
    title,
    description,
    image,
    url,
    type: 'product'
  };
}