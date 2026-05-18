import { LandingFooter } from "./LandingFooter";
import { LandingHeroV2Test } from "./LandingHeroV2Test";
import { LandingNavbar } from "./LandingNavbar";
import { LandingReports } from "./LandingReports";
import { LandingResults } from "./LandingResults";
import { LandingTools } from "./LandingTools";

export function HormoscaleLanding() {
  return (
    <>
      <LandingNavbar />
      <main>
        <LandingHeroV2Test />
        <LandingTools />
        <LandingResults />
        <LandingReports />
      </main>
      <LandingFooter />
    </>
  );
}
