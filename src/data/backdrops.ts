import type { BackdropPalette } from "@/types/landing";

export const SITE_ASSETS = {
  storeBuilderPreview: "/images/store-builder-preview.png",
  heroMobileVideo: "https://ordexe.app/videos/1.mp4",
} as const;

export const STONE_ASSETS = {
  cliffLeft: "/images/stones/cliff-left.avif",
  cliffRight: "/images/stones/cliff-right.avif",
  dome: "/images/stones/stone-dome.avif",
  monolith: "/images/stones/stone-monolith.avif",
  boulder: "/images/stones/stone-boulder.avif",
  peak: "/images/stones/stone-peak.avif",
  crest: "/images/stones/stone-crest.avif",
} as const;

export const BACKDROP_PALETTES = {
  coralSky: {
    color: "#eb7c4d",
    gradient:
      "radial-gradient(circle at 18% 18%, rgba(235,95,45,0.85), transparent 52%), radial-gradient(circle at 82% 24%, rgba(120,175,215,0.85), transparent 54%), linear-gradient(135deg, #e76a3b 0%, #f1c38e 48%, #9dc3d8 100%)",
  },
  oceanSand: {
    color: "#4f7ba8",
    gradient:
      "radial-gradient(circle at 20% 22%, rgba(59,112,175,0.88), transparent 52%), radial-gradient(circle at 84% 78%, rgba(226,154,104,0.82), transparent 54%), linear-gradient(135deg, #3f6b99 0%, #98bdd9 50%, #e7b58c 100%)",
  },
  duskSlate: {
    color: "#d97b54",
    gradient:
      "radial-gradient(circle at 18% 24%, rgba(224,110,65,0.86), transparent 52%), radial-gradient(circle at 82% 20%, rgba(132,148,205,0.84), transparent 54%), linear-gradient(135deg, #dc7448 0%, #ebb49b 48%, #8ea4d2 100%)",
  },
  sageGold: {
    color: "#538a85",
    gradient:
      "radial-gradient(circle at 18% 18%, rgba(58,138,128,0.86), transparent 52%), radial-gradient(circle at 84% 26%, rgba(224,174,114,0.82), transparent 54%), linear-gradient(135deg, #3d8078 0%, #9bc2bd 48%, #e4be92 100%)",
  },
} satisfies Record<string, BackdropPalette>;
