import TrainingSite from "@/components/TrainingSite";
import VideoExperience from "@/components/VideoExperience";
import { brand } from "@/lib/brand";

export const metadata = {
  title: `${brand.name} — ${brand.tagline}`,
  description:
    "Transformative engineering training that embeds you inside a real software company — real code, real teams, and a real career outcome.",
};

export default function RootPage() {
  return (
    <VideoExperience>
      <TrainingSite />
    </VideoExperience>
  );
}
