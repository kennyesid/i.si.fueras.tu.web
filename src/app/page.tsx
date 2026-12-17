import { Navbar } from "@/components/layouts/Navbar";
import { Footer } from "@/components/layouts/Footer";
import { LatamLandingExperience } from "@/features/vouchers";

export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full">
      <Navbar />
      <LatamLandingExperience />
      <Footer />
    </main>
  );
}
