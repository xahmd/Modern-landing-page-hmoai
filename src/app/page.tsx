import { HeroSection } from "./components/HeroSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { DevelopersSection } from "./components/DevelopersSection";
import { EcosystemSection } from "./components/EcosystemSection";
import { LaunchSection } from "./components/LaunchSection";
import { NetworkSection } from "./components/NetworkSection";
import { ClosingSection } from "./components/ClosingSection";
import { FooterSection } from "./components/FooterSection";
import { Navbar } from "./components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen w-full overflow-hidden bg-black text-white">
        <video
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260217_030345_246c0224-10a4-422c-b324-070b7c0eceda.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex min-h-screen flex-col pt-20 md:pt-24">
          <HeroSection />
        </div>
      </main>

      <FeaturesSection />
      <DevelopersSection />
      <EcosystemSection />
      <LaunchSection />
      <NetworkSection />
      <ClosingSection />
      <FooterSection />
    </>
  );
}
