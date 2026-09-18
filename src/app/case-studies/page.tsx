import type { Metadata } from "next";
import CaseStudiesPage from "@/components/CaseStudiesPage";

export const metadata: Metadata = {
  title: "Case Studies — JTA Software",
  description:
    "A research-led collection of public AI implementations across customer service, financial services, life sciences, education, manufacturing and software engineering. Featured organisations are independent industry examples, not JTA Software clients.",
};

export default function CaseStudiesRoute() {
  return <CaseStudiesPage />;
}
