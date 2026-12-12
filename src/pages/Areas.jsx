
import AreasHero from "../sections/areas/AreasHero";
import AreasReach from "../sections/areas/AreasReach";
import AreasList from "../sections/areas/AreasList";

/* ========================================
   SERVICE AREAS MAIN PAGE
======================================== */

export default function Areas() {
  return (
    <main
      id="areas-page"

      className="
        relative w-full overflow-hidden

        bg-[var(--background)]
        text-[var(--foreground)]
      "
    >

      {/* SECTION 01 — SERVICE AREAS HERO */}

      <AreasHero />

      {/* SECTION 02 — OUR GEOGRAPHIC REACH */}

      <AreasReach />

      {/* SECTION 03 — SERVICE AREAS LIST */}

      <AreasList />

      {/* SECTION 04 — LOCAL EXPERTISE */}


      {/* SECTION 05 — FREQUENTLY ASKED QUESTIONS */}


      {/* SECTION 06 — FINAL CTA */}


    </main>
  );
}
