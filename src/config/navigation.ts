export type NavSectionKey =
  | "about"
  | "education"
  | "signals"
  | "copyTrading"
  | "products"
  | "marketReview"
  | "reviews"
  | "contacts";

export interface NavItemConfig {
  id: string;
  href: string;
  key: NavSectionKey;
  icon:
    | "compass"
    | "graduation"
    | "radio"
    | "copy"
    | "products"
    | "youtube"
    | "reviews"
    | "mail";
}

export const NAV_ITEMS: NavItemConfig[] = [
  { id: "about", href: "#about", key: "about", icon: "compass" },
  { id: "education", href: "#education", key: "education", icon: "graduation" },
  { id: "signals", href: "#signals", key: "signals", icon: "radio" },
  { id: "copy-trading", href: "#copy-trading", key: "copyTrading", icon: "copy" },
  { id: "products", href: "#products", key: "products", icon: "products" },
  { id: "market-review", href: "#market-review", key: "marketReview", icon: "youtube" },
  { id: "reviews", href: "#reviews", key: "reviews", icon: "reviews" },
  { id: "contacts", href: "#contacts", key: "contacts", icon: "mail" },
];
