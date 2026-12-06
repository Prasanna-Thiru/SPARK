import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import PortfolioShowcase from "@/components/sections/PortfolioShowcase";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore Spark Event Management's portfolio capabilities across corporate events, brand promotions, manpower deployments and creative campaigns.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        title="Our"
        highlight="Portfolio"
        subtitle="Work That Brings Ideas to Life."
        breadcrumb="Portfolio"
      />
      <PortfolioShowcase />
    </>
  );
}
