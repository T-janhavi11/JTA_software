import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import CapabilitySpectrum from "@/components/CapabilitySpectrum";
import Services from "@/components/Services";
import UseCaseExplorer from "@/components/UseCaseExplorer";
import WhoWeBuildFor from "@/components/WhoWeBuildFor";
import SelectedProof from "@/components/SelectedProof";
import WaysToWork from "@/components/WaysToWork";
import Process from "@/components/Process";
import Experience from "@/components/Experience";
import FinalConsultation from "@/components/FinalConsultation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <CapabilitySpectrum />
        <Services />
        <UseCaseExplorer />
        <WhoWeBuildFor />
        <SelectedProof />
        <WaysToWork />
        <Process />
        <Experience />
        <FinalConsultation />
      </main>
      <Footer />
    </>
  );
}
