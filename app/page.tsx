import Hero from "@/components/Hero";
import ToolsSection from "@/components/ToolsSection";
import PricingSection from "@/components/PricingSection";
import NotifyForm from "@/components/NotifyForm";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ToolsSection />
      <PricingSection />
      <NotifyForm />
    </main>
  );
}
