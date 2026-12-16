import PageMeta from "@/components/shared/PageMeta";
import ProjectsHeader from "../components/projects/ProjectsHeader";
import JahiSection from "../components/projects/JahiSection";
import GrandeurSection from "../components/projects/GrandeurSection";
import GuzapeSection from "../components/projects/GuzapeSection";
import KadoSection from "../components/projects/KadoSection";
import IduSection from "../components/projects/IduSection";
import HowWeBuildSection from "../components/projects/HowWeBuildSection";
import PortfolioTypesSection from "../components/projects/PortfolioTypesSection";

export default function Projects() {
  return (
    <main>
      <PageMeta
        title="Projects | Zenith Homes and Apartments"
        description="The Dream Home and Grandeur Jahi now selling, Zenith Terraces delivered in Guzape, Kado Homes sold, Idu Estate rising: five points on the sun's climb across Abuja."
      />
      <ProjectsHeader />
      <JahiSection />
      <GrandeurSection />
      <GuzapeSection />
      <KadoSection />
      <IduSection />
      <HowWeBuildSection />
      <PortfolioTypesSection />
    </main>
  );
}
