export const WHATSAPP_BASE = "https://wa.me/55119s59667880";

export const HERO_IMG = "/images/gois.jpg";

export const STYLE_TAGS = ["Cybertribal", "Anime Tattoo", "Blackwork"] as const;

export type GalleryCategory = "cybertribal" | "anime" | "exclusivos";

export interface PortfolioItem {
  id: string;
  category: GalleryCategory;
  title: string;
  img: string;
  meta: string;
}

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: "p1",
    category: "cybertribal",
    title: "Cyber tribal",
    img: "/images/cybertribal1.jpg",
    meta: "Cybertribal",
  },
  {
    id: "p2",
    category: "anime",
    title: "Mū, segundo tsuchikage",
    img: "/images/anime tatto1.jpg",
    meta: "Anime Tattoo",
  },
  {
    id: "p3",
    category: "exclusivos",
    title: "denji cyber tribal",
    img: "/images/exclusivo1.jpg",
    meta: "Exclusivo",
  },
  {
    id: "p4",
    category: "cybertribal",
    title: "cyber tribal",
    img: "/images/cybertribal2.jpg",
    meta: "Cybertribal",
  },
  {
    id: "p5",
    category: "anime",
    title: "painel nikka — costas",
    img: "/images/anime tatto2.jpg",
    meta: "Anime Tattoo",
  },
  {
    id: "p6",
    category: "exclusivos",
    title: "misa — Antebraço",
    img: "/images/exclusivo2.jpg",
    meta: "Exclusivo",
  },
];

export const STUDIO_IMG =
  "https://images.pexels.com/photos/4123855/pexels-photo-4123855.jpeg?auto=compress&cs=tinysrgb&w=1000";
export const HEALED_IMG =
  "https://images.pexels.com/photos/8175587/pexels-photo-8175587.jpeg?auto=compress&cs=tinysrgb&w=900";
