import type { Metadata } from "next";
import NetworkingPage from "@/components/NetworkingPage";

export const metadata: Metadata = {
  title: "Networking Events — JTA Software",
  description:
    "Workshops, roundtables and practical AI sessions hosted by JTA Software for founders, researchers, engineers and industry professionals.",
};

export default function NetworkingRoute() {
  return <NetworkingPage />;
}
