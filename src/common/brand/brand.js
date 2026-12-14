export const BRAND_NAME_AR = 'مقياس'
export const BRAND_NAME_EN = 'Miqyas'

export const BRAND_ASSETS = {
  wordmark: {
    dark: {
      ar: '/brand/wordmark-ar-dark.png',
      en: '/brand/wordmark-en-dark.png',
    },
    light: {
      ar: '/brand/wordmark-ar-light.png',
      en: '/brand/wordmark-en-light.png',
    },
  },
  icon: {
    dark: '/brand/icon-dark.png',
    light: '/brand/icon-light.png',
  },
}

export function getBrandName(locale) {
  return locale === 'en' ? BRAND_NAME_EN : BRAND_NAME_AR
}
