export type HypeTag = {
  slug: string;
  brand: string;
  campaign: string;
  id: string;
  link: string;
  offerCode?: string;
  offerDescription?: string;
  destination?: string;
  attributionWindow?: string;
  trackingPolicy?: string;
  dataFreshness?: string;
};

// Illustrative preview data, including offer and attribution details.
export const activeTags: HypeTag[] = [
  {
    slug: "aster",
    brand: "Aster",
    campaign: "Aster · Everyday Rituals",
    id: "HT-MAYA-AST26",
    link: "hype.link/maya/aster",
    offerCode: "MAYA15",
    offerDescription: "15% off eligible products · Valid through 30 Nov 2026",
    destination: "aster.example/daily-serum",
    attributionWindow: "7-day click, campaign-specific",
    trackingPolicy: "Eligible last-click attribution",
    dataFreshness: "Typically updates within 24 hours",
  },
  {
    slug: "forme",
    brand: "Forme",
    campaign: "Forme · Move Together",
    id: "HT-MAYA-FRM26",
    link: "hype.link/maya/forme",
    offerCode: "MAYA10",
    offerDescription: "10% off eligible products · Valid through 30 Nov 2026",
    destination: "forme.example/move-together",
    attributionWindow: "7-day click, campaign-specific",
    trackingPolicy: "Eligible last-click attribution",
    dataFreshness: "Typically updates within 24 hours",
  },
  {
    slug: "kinfolk",
    brand: "Kinfolk",
    campaign: "Kinfolk · At Home",
    id: "HT-MAYA-KIN26",
    link: "hype.link/maya/kinfolk",
    offerCode: "MAYA15",
    offerDescription: "15% off eligible products · Valid through 30 Nov 2026",
    destination: "kinfolk.example/at-home",
    attributionWindow: "7-day click, campaign-specific",
    trackingPolicy: "Eligible last-click attribution",
    dataFreshness: "Typically updates within 24 hours",
  },
];
