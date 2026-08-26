import { BeforeAfter } from "@/components/BeforeAfter";
import { DemoFeature } from "@/components/DemoFeature";
import { CreativeDevelopment } from "@/components/CreativeDevelopment";
import { EmailSignup } from "@/components/EmailSignup";
import { FloatingMotifs } from "@/components/FloatingMotifs";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ArtDirectionSection } from "@/components/IllustrationCommitment";
import { ProcessSteps } from "@/components/ProcessSteps";
import { AudienceSection } from "@/components/AudienceSection";
import { StorySection } from "@/components/StorySection";
import { VoteSection } from "@/components/VoteSection";
import { getAssetAvailability } from "@/lib/assets";

export default function Home() {
  const assets = getAssetAvailability();

  return (
    <>
      <FloatingMotifs />
      <Header />
      <main className="relative overflow-hidden pb-10">
        <Hero heroIllustration={assets.heroIllustration} />
        <DemoFeature demoVideo={assets.demoVideo} />
        <CreativeDevelopment />
        <StorySection />
        <VoteSection />
        <BeforeAfter
          storybookPage={assets.storybookPage}
          animationStill={assets.animationStill}
        />
        <ProcessSteps />
        <ArtDirectionSection />
        <AudienceSection />
        <EmailSignup />
      </main>
      <Footer />
    </>
  );
}
