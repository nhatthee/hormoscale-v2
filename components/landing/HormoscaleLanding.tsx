import { LandingFooter } from "./LandingFooter";
import { LandingHero } from "./LandingHero";
import { LandingNavbar } from "./LandingNavbar";
import { LandingReports } from "./LandingReports";
import { LandingResults } from "./LandingResults";
import { LandingTools } from "./LandingTools";

export function HormoscaleLanding() {
  return (
    <>
      <LandingNavbar />
      <main>
        <LandingHero />
        <LandingTools />
        <LandingResults />
        <LandingReports />
      </main>
      <LandingFooter />
    </>
  );
}
