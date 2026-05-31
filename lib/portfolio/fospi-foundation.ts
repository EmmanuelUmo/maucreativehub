export const fospiFoundationProject = {
  slug: "fospi-foundation",
  title: "Fospi Foundation Brand Transformation",
  client: "Fospi Foundation USA",
  category: "branding" as const,
  description:
    "A full brand transformation for Fospi Foundation — from visual identity and print collateral to awareness campaigns, event promotions, and social media creatives that elevated their presence across digital platforms.",
  tags: ["Brand Identity", "Event Design", "Print Collateral", "Social Media", "Awareness Campaigns"],
  result: "3x growth in social engagement within three months",
  coverImage: "/portfolio/fospi-foundation/hepatitis-awareness.png",
  featured: true,
};

export type FospiGalleryCategory =
  | "All"
  | "Brand Identity"
  | "Awareness Campaigns"
  | "Events & Social"
  | "Food & Lifestyle";

export type FospiGalleryItem = {
  id: string;
  title: string;
  category: Exclude<FospiGalleryCategory, "All">;
  image: string;
};

export const fospiGalleryItems: FospiGalleryItem[] = [
  {
    id: "hepatitis-awareness",
    title: "Liver Cancer Awareness Campaign",
    category: "Awareness Campaigns",
    image: "/portfolio/fospi-foundation/hepatitis-awareness.png",
  },
  {
    id: "call-for-volunteers",
    title: "Volunteer Recruitment Flyer",
    category: "Awareness Campaigns",
    image: "/portfolio/fospi-foundation/call-for-volunteers.png",
  },
  {
    id: "id-card-design",
    title: "Foundation ID Card Design",
    category: "Brand Identity",
    image: "/portfolio/fospi-foundation/id-card-design.png",
  },
  {
    id: "cosmetic-mockup",
    title: "Brand Product Mockup",
    category: "Brand Identity",
    image: "/portfolio/fospi-foundation/cosmetic-mockup.png",
  },
  {
    id: "18th-anniversary",
    title: "18th Anniversary Celebration",
    category: "Events & Social",
    image: "/portfolio/fospi-foundation/18th-anniversary.png",
  },
  {
    id: "crossover-service",
    title: "Crossover Service Promo",
    category: "Events & Social",
    image: "/portfolio/fospi-foundation/crossover-service.png",
  },
  {
    id: "family-life-service",
    title: "Family Life Service Flyer",
    category: "Events & Social",
    image: "/portfolio/fospi-foundation/family-life-service.png",
  },
  {
    id: "abuja-meet-greet",
    title: "Abuja Meet & Greet Event",
    category: "Events & Social",
    image: "/portfolio/fospi-foundation/abuja-meet-greet.png",
  },
  {
    id: "finance-workshop",
    title: "Finance Workshop Promo",
    category: "Events & Social",
    image: "/portfolio/fospi-foundation/finance-workshop.png",
  },
  {
    id: "barbecue-small-groups",
    title: "Barbecue in Small Groups",
    category: "Events & Social",
    image: "/portfolio/fospi-foundation/barbecue-small-groups.png",
  },
  {
    id: "game-night-event",
    title: "Game Night Event Flyer",
    category: "Events & Social",
    image: "/portfolio/fospi-foundation/game-night-event.png",
  },
  {
    id: "game-night-afterparty",
    title: "Game Night & After Party",
    category: "Events & Social",
    image: "/portfolio/fospi-foundation/game-night-afterparty.png",
  },
  {
    id: "october-fest-event",
    title: "October Fest Barbecue & Booze",
    category: "Events & Social",
    image: "/portfolio/fospi-foundation/october-fest-event.png",
  },
  {
    id: "listening-party",
    title: "Single Listening Party",
    category: "Events & Social",
    image: "/portfolio/fospi-foundation/listening-party.png",
  },
  {
    id: "viju-boi-single",
    title: "VIJU BOI Single Launch",
    category: "Events & Social",
    image: "/portfolio/fospi-foundation/viju-boi-single.png",
  },
  {
    id: "byob-grills-party",
    title: "BYOB & Grills Party",
    category: "Events & Social",
    image: "/portfolio/fospi-foundation/byob-grills-party.png",
  },
  {
    id: "event-promo",
    title: "Event Promotional Design",
    category: "Events & Social",
    image: "/portfolio/fospi-foundation/event-promo.png",
  },
  {
    id: "june-campaign",
    title: "June Campaign Creative",
    category: "Events & Social",
    image: "/portfolio/fospi-foundation/june-campaign.png",
  },
  {
    id: "november-training",
    title: "November Training Promo",
    category: "Events & Social",
    image: "/portfolio/fospi-foundation/november-training.png",
  },
  {
    id: "fysen-foods",
    title: "Fysen Foods Brand Design",
    category: "Food & Lifestyle",
    image: "/portfolio/fospi-foundation/fysen-foods.png",
  },
  {
    id: "adidys-kitchen",
    title: "Adidy's Kitchen Promo",
    category: "Food & Lifestyle",
    image: "/portfolio/fospi-foundation/adidys-kitchen.png",
  },
  {
    id: "kewon-games-arcade",
    title: "Kewon Games Arcade Flyer",
    category: "Events & Social",
    image: "/portfolio/fospi-foundation/kewon-games-arcade.png",
  },
];

export const fospiGalleryCategories: FospiGalleryCategory[] = [
  "All",
  "Brand Identity",
  "Awareness Campaigns",
  "Events & Social",
  "Food & Lifestyle",
];
