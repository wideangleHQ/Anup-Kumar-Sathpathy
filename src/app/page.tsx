import { Achievements } from "@/components/home/Achievements";
import { CareerGlance } from "@/components/home/CareerGlance";
import { CareerPreview } from "@/components/home/CareerPreview";
import { Closing } from "@/components/home/Closing";
import { Contributions } from "@/components/home/Contributions";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { MediaPreview } from "@/components/home/MediaPreview";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Introduction />
      <CareerGlance />
      <CareerPreview />
      <Contributions />
      <Achievements />
      <MediaPreview />
      <Closing />
    </main>
  );
}
