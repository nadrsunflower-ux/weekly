import { Header } from "@/components/sections/Header";
import { DiffuserSection } from "@/components/sections/DiffuserSection";
import { BirthdaySection } from "@/components/sections/BirthdaySection";
import { VideoContentSection } from "@/components/sections/VideoContentSection";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <DiffuserSection />
      <BirthdaySection />
      <VideoContentSection />
      <Footer />
    </main>
  );
}
