import type { Metadata } from "next";
import AboutPage from "@/components/AboutPage";

export const metadata: Metadata = {
  title: "About Us — JTA Software",
  description:
    "JTA Software is an AI, automation and software-development company building practical digital products — from focused websites to AI systems and business automation.",
};

export default function AboutUsRoute() {
  return <AboutPage />;
}
