import React, { Suspense, lazy } from "react";
import { HeroSection } from "../components/HeroSection";

const BentoGrid = lazy(() =>
  import("../components/BentoGrid").then((m) => ({ default: m.BentoGrid })),
);
const Industries = lazy(() =>
  import("../components/Industries").then((m) => ({ default: m.Industries })),
);
const ClientShowcase = lazy(() =>
  import("../components/ClientShowcase").then((m) => ({
    default: m.ClientShowcase,
  })),
);
const CTASection = lazy(() =>
  import("../components/CTASection").then((m) => ({ default: m.CTASection })),
);
const CaseStudies = lazy(() =>
  import("../components/CaseStudies").then((m) => ({
    default: m.CaseStudies,
  })),
);
const Timeline = lazy(() =>
  import("../components/Timeline").then((m) => ({ default: m.Timeline })),
);
const TeamSection = lazy(() =>
  import("../components/TeamSection").then((m) => ({
    default: m.TeamSection,
  })),
);

export function HomePage() {
  return (
    <>
      <HeroSection />
      <Suspense fallback={null}>
        <BentoGrid />
      </Suspense>
      <Suspense fallback={null}>
        <Industries />
      </Suspense>
      <Suspense fallback={null}>
        <ClientShowcase />
      </Suspense>
      <Suspense fallback={null}>
        <CTASection />
      </Suspense>
      <Suspense fallback={null}>
        <CaseStudies />
      </Suspense>
      <Suspense fallback={null}>
        <Timeline />
      </Suspense>
      <Suspense fallback={null}>
        <TeamSection />
      </Suspense>
    </>
  );
}

