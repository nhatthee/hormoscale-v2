import { ArrowRight } from "lucide-react";

const tools = [
  {
    eyebrow: "01",
    badge: "CORE ENGINE",
    title: "GLP-1 Projection Engine",
    description:
      "Personalized weight loss projections built from real clinical data.",
    cta: "Start Projection",
    type: "projection",
  },
  {
    eyebrow: "02",
    badge: "NEW",
    title: "Metabolic Adaptation Timeline™",
    description:
      "Understand how your body adapts over time and what to expect at every stage.",
    cta: "Explore Timeline",
    type: "timeline",
  },
  {
    eyebrow: "03",
    badge: "NEW",
    title: "GLP-1 Cost & Outcome Planner™",
    description:
      "Plan your investment with clarity. See costs, outcomes, and value over time.",
    cta: "Plan Your Investment",
    type: "cost",
  },
];

function ToolVisual({ type }: { type: string }) {
  if (type === "timeline") {
    return (
      <div className="mt-7 rounded-2xl bg-[linear-gradient(180deg,#fff,#f7f2ff)] p-5 shadow-inner ring-1 ring-[#ece4ff]">
        <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-bold text-[#1b1552]">
          {["Phase 1", "Phase 2", "Phase 3", "Phase 4"].map((phase, index) => (
            <div key={phase}>
              <p className="text-[#5d2df0]">{phase}</p>
              <p className="mt-1 text-[#6c688b]">
                Weeks {index * 4 + 1}–{index * 4 + 4}
              </p>
            </div>
          ))}
        </div>

        <div className="relative mt-8 h-36 overflow-hidden rounded-xl bg-white">
          <svg viewBox="0 0 400 140" className="h-full w-full">
            <path
              d="M0 120 C60 60 100 75 145 55 S220 40 270 25 S345 14 400 8"
              fill="none"
              stroke="#8d63ff"
              strokeWidth="4"
            />
            {[80, 170, 260, 345].map((x, i) => (
              <circle
                key={x}
                cx={x}
                cy={[72, 48, 28, 16][i]}
                r="7"
                fill="white"
                stroke="#8d63ff"
                strokeWidth="4"
              />
            ))}
          </svg>
        </div>
      </div>
    );
  }

  if (type === "cost") {
    return (
      <div className="mt-7 grid grid-cols-[1fr_120px] gap-5 rounded-2xl bg-white p-5 shadow-inner ring-1 ring-[#ece4ff]">
        <div className="space-y-4 text-sm">
          {[
            ["Estimated Total Cost", "$4,480 – $7,560"],
            ["Estimated Cost per lb Lost", "$12.40 – $23.10"],
            ["Est. Cost per Pound Lost", "$12.40 – $23.10"],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-[11px] text-[#7a7398]">{label}</p>
              <p className="mt-1 text-[15px] font-extrabold text-[#16104b]">
                {value}
              </p>
            </div>
          ))}
        </div>

        <div className="grid place-items-center">
          <div className="relative size-24 rounded-full bg-[conic-gradient(#5b2fe8_0_62%,#a78bfa_62%_82%,#d8ccff_82%_100%)] p-5">
            <div className="grid h-full w-full place-items-center rounded-full bg-white text-center text-[9px] font-extrabold text-[#16104b]">
              Total
              <br />
              14–20
              <br />
              Months
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-7 rounded-2xl bg-white p-5 shadow-inner ring-1 ring-[#ece4ff]">
      <p className="text-[11px] font-bold text-[#1b1552]">
        Projected Weight Change
      </p>

      <div className="mt-4 h-40 rounded-xl bg-[linear-gradient(180deg,#fff,#faf7ff)] p-3">
        <svg viewBox="0 0 420 190" className="h-full w-full">
          {[30, 70, 110, 150].map((y) => (
            <line
              key={y}
              x1="20"
              x2="400"
              y1={y}
              y2={y}
              stroke="#ece7fb"
              strokeDasharray="3 4"
            />
          ))}

          <path
            d="M20 28 C90 48 145 70 210 105 S320 138 400 148"
            fill="none"
            stroke="#9e8df8"
            strokeWidth="3"
            strokeDasharray="4 5"
          />
          <path
            d="M20 28 C95 56 160 88 220 125 S330 154 400 164"
            fill="none"
            stroke="#6d42ee"
            strokeWidth="4"
          />
          <path
            d="M20 28 C100 64 160 105 225 148 S325 176 400 184"
            fill="none"
            stroke="#c8b9ff"
            strokeWidth="3"
          />
        </svg>
      </div>

      <div className="mt-4 flex justify-between text-[11px] font-semibold text-[#5c5680]">
        <span>Conservative</span>
        <span>Average</span>
        <span>Optimized</span>
      </div>
    </div>
  );
}

export default function FeaturedToolsSection() {
  return (
    <section id="tools" className="bg-white py-20">
      <div className="mx-auto max-w-[1320px] px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[rgba(109,40,217,0.75)]">
            ✦ Our Core Tools
          </p>

          <h2 className="mt-6 font-serif text-[38px] font-semibold tracking-[-0.04em] text-[#0B1026]">
            Everything you need for a smarter GLP-1 journey
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15px] font-medium leading-[1.65] text-[#4B5872] sm:text-[16px]">
            Three powerful tools. One intelligent platform.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {tools.map((tool) => (
            <article
              key={tool.title}
              className="rounded-[24px] border border-[#eee7ff] bg-white p-7 shadow-[0_24px_70px_rgba(42,22,110,0.07)] transition hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(72,38,160,0.12)]"
            >
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-[#f3edff] px-3 py-1.5 text-[11px] font-extrabold text-[#7a57ea]">
                  {tool.eyebrow}
                </span>

                <span className="rounded-full bg-[#f3edff] px-3 py-1.5 text-[11px] font-extrabold text-[#6a35e9]">
                  ✦ {tool.badge}
                </span>
              </div>

              <h3 className="mt-6 font-serif text-[24px] font-semibold tracking-[-0.03em] text-[#0B1026]">
                {tool.title}
              </h3>

              <p className="mt-3 min-h-12 max-w-[52ch] text-[15px] font-medium leading-[1.62] text-[#59657A] sm:text-[15.5px]">
                {tool.description}
              </p>

              <ToolVisual type={tool.type} />

              <a
                href="#"
                className="mt-6 flex items-center justify-between rounded-xl border border-[#ece4ff] bg-white px-6 py-4 text-[13px] font-bold tracking-[-0.01em] text-[#5322e8] shadow-sm transition hover:bg-[#fbf8ff]"
              >
                {tool.cta}
                <ArrowRight className="size-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}