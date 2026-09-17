import Hero from "@/components/Hero";
import CapabilitySpectrum from "@/components/CapabilitySpectrum";
import Services from "@/components/Services";
import UseCaseExplorer from "@/components/UseCaseExplorer";
import WhoWeBuildFor from "@/components/WhoWeBuildFor";
import SelectedProof from "@/components/SelectedProof";
import FinalConsultation from "@/components/FinalConsultation";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <CapabilitySpectrum />
      <Services />
      <UseCaseExplorer />
      <WhoWeBuildFor />
      <SelectedProof />
      <FinalConsultation />
    </main>
  );
}
