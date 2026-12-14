export const queryKeys = {
  home: {
    page: (lang) => ["home", "page", lang],
    banner: (lang) => ["home", "banner", lang],
    highlights: (lang) => ["home", "highlights", lang],
    achievements: (lang) => ["home", "achievements", lang],
  },
  services: {
    groups: (lang) => ["services", "groups", lang],
    consultBanner: (lang) => ["services", "consultBanner", lang],
    all: (lang) => ["services", "all", lang],
    details: (id, lang) => ["services", "details", id, lang],
  },
  blog: {
    all: (lang) => ["blog", "all", lang],
    article: (id, lang) => ["blog", "article", id, lang],
  },
  about: {
    summary: (lang) => ["about", "summary", lang],
    whySanad: (lang) => ["about", "whySanad", lang],
    page: (lang) => ["about", "page", lang],
  },
  contact: {
    callUs: (lang) => ["contact", "callUs", lang],
    socialLinks: (lang) => ["contact", "socialLinks", lang],
    serviceRequestWhy: (lang) => ["contact", "serviceRequestWhy", lang],
    serviceRequestCities: (lang) => ["contact", "serviceRequestCities", lang],
  },
};

export default queryKeys;
