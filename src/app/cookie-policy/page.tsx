import type { Metadata } from "next";
import CookiePolicyPage from "@/components/CookiePolicyPage";

export const metadata: Metadata = {
  title: "Cookie Policy — JTA Software",
  description:
    "How JTA Software uses necessary, functional and analytics cookies, and how to change those preferences.",
};

export default function CookiePolicyRoute() {
  return <CookiePolicyPage />;
}
