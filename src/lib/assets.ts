import fs from "node:fs";
import path from "node:path";

function publicAssetExists(relativePath: string) {
  return fs.existsSync(path.join(process.cwd(), "public", relativePath));
}

export type AssetAvailability = {
  heroIllustration: boolean;
  storybookPage: boolean;
  animationStill: boolean;
  demoVideo: boolean;
};

export function getAssetAvailability(): AssetAvailability {
  return {
    heroIllustration: publicAssetExists(
      "assets/creative/bear-teaser/hero-illustration.png",
    ),
    storybookPage: publicAssetExists("assets/storybook-page-placeholder.png"),
    animationStill: publicAssetExists("assets/animation-still-placeholder.png"),
    demoVideo: publicAssetExists("assets/demo-placeholder.mp4"),
  };
}
