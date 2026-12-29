import { AnnouncementBar } from "@/components/ui/organisms/AnnouncementBar";
import { Header } from "@/components/ui/organisms/Header";
import { Footer } from "@/components/ui/organisms/Footer";
import { MobileContactBar } from "@/components/ui/organisms/MobileContactBar";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { ShopByRoomSection } from "@/components/sections/home/ShopByRoomSection";
import { FeaturedCollectionsSection } from "@/components/sections/home/FeaturedCollectionsSection";
import { NewArrivalsSection } from "@/components/sections/home/NewArrivalsSection";
import { ShopByStyleSection } from "@/components/sections/home/ShopByStyleSection";
import { ShopTheLookSection } from "@/components/sections/home/ShopTheLookSection";
import { BestSellersSection } from "@/components/sections/home/BestSellersSection";
import { CraftSection } from "@/components/sections/home/CraftSection";
import { ShowroomSection } from "@/components/sections/home/ShowroomSection";
import { SaleBandSection } from "@/components/sections/home/SaleBandSection";
import { JournalSection } from "@/components/sections/home/JournalSection";
import { TestimonialsSection } from "@/components/sections/home/TestimonialsSection";
import { TrustStripSection } from "@/components/sections/home/TrustStripSection";
import { FinalCtaSection } from "@/components/sections/home/FinalCtaSection";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Header variant="overlay" />
      <main className="flex-1">
        <HeroSection />
        <ShopByRoomSection />
        <FeaturedCollectionsSection />
        <NewArrivalsSection />
        <ShopByStyleSection />
        <ShopTheLookSection />
        <BestSellersSection />
        <CraftSection />
        <ShowroomSection />
        <SaleBandSection />
        <JournalSection />
        <TestimonialsSection />
        <TrustStripSection />
        <FinalCtaSection />
      </main>
      <Footer />
      {/* Space so the sticky mobile bar never covers the footer bottom */}
      <div className="h-14 md:hidden" aria-hidden="true" />
      <MobileContactBar />
    </>
  );
}
