import type { Metadata } from "next";
import ProgressPage from "@/components/ProgressPage";

export const metadata: Metadata = {
  title: "Progress — JTA Software",
  description:
    "We turn ideas, bottlenecks and manual workflows into practical digital products. See how JTA Software works and the experience behind the company.",
};

export default function ProgressRoute() {
  return <ProgressPage />;
}
