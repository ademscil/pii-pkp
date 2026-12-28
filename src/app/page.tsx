import { HeroSlider } from "@/components/sections/hero-slider";
import { ServicesSection } from "@/components/sections/services";
import { BannerHighlight } from "@/components/sections/banner-highlight";
import { AboutSection } from "@/components/sections/about-section";
import { NewsGrid } from "@/components/sections/news-grid";
import { BenefitsCarousel } from "@/components/sections/benefits-carousel";
import { AgendaSlider } from "@/components/sections/agenda-slider";
import { PartnersGrid } from "@/components/sections/partners-grid";
import { DocumentsSection } from "@/components/sections/documents";
import { getAllCmsSections } from "@/lib/cms-service";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const cms = await getAllCmsSections();

  return (
    <div className="flex flex-col w-full">
      <HeroSlider data={cms.hero} />
      <ServicesSection data={cms.services} whatsappDigits={cms.site.whatsappDigits} />
      <BannerHighlight data={cms.programs} whatsappDigits={cms.site.whatsappDigits} />
      <AboutSection data={cms.about} />
      <NewsGrid data={cms.news} />
      <BenefitsCarousel data={cms.benefits} />
      <AgendaSlider data={cms.agenda} />
      <PartnersGrid data={cms.partners} />
      <DocumentsSection data={cms.documents} />
    </div>
  );
}
