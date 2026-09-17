import type { Metadata } from "next";
import ResearchPage from "@/components/ResearchPage";

export const metadata: Metadata = {
  title: "Research — JTA Software",
  description:
    "Selected academic research by Janhavi Ajay Talhar, founder of JTA Software, across forecasting, geospatial intelligence, optimisation, cybersecurity and machine learning.",
};

export default function ResearchRoute() {
  return <ResearchPage />;
}
