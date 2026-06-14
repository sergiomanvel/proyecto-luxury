import { Section, SectionHeader } from "@/app/components/ui/Section";
import { showroom } from "@/app/lib/content";
import Showroom3D from "./Showroom3D";

export default function Showroom() {
  return (
    <Section id="showroom">
      <SectionHeader
        index="02"
        label={showroom.eyebrow}
        title={showroom.title}
        intro={showroom.intro}
      />

      <div className="mt-12 lg:mt-14">
        <Showroom3D />
      </div>
    </Section>
  );
}
