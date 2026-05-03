import katex from "katex";
import "katex/dist/katex.min.css";

// ─── KaTeX helper components ───────────────────────────────────────────────
function BlockFormula({ tex, color = "#111" }) {
  const html = katex.renderToString(tex, {
    displayMode: true,
    throwOnError: false,
    output: "html",
  });
  return (
    <div
      style={{ color, overflowX: "auto" }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function InlineFormula({ tex, color = "#111" }) {
  const html = katex.renderToString(tex, {
    displayMode: false,
    throwOnError: false,
    output: "html",
  });
  return (
    <span
      style={{ color }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

// ─── Data ──────────────────────────────────────────────────────────────────

const heroImage =
  "https://static.scientificamerican.com/sciam/cache/file/A892B9E7-BB81-46AC-97F0708055CDF170_source.jpeg";

const chemStories = [
  {
    tag: "MOXIE Experiment",
    title: "NASA proved CO₂ electrolysis works on the Martian surface — at small scale.",
    summary:
      "MOXIE (Mars Oxygen In-Situ Resource Utilization Experiment) rode aboard NASA's Perseverance rover and successfully produced oxygen on Mars multiple times between 2021 and 2023. The device ingested Martian air, filtered dust, heated the CO₂ to around 800 °C, and split it electrochemically across a solid oxide electrolysis cell. Each run produced up to 10 grams of O₂ per hour — a tiny but historic proof that in-situ resource utilization (ISRU) on Mars is chemically achievable. Scaling this to human mission needs is the engineering challenge ahead.",
    image: "https://i.insider.com/54ad8d226bb3f7a01aba7179?width=800&format=jpeg&auto=webp",
    formulas: [
      {
        label: "Overall MOXIE Reaction",
        tex: "2\\,\\mathrm{CO_2} \\xrightarrow{\\text{electrolysis, 800°C}} 2\\,\\mathrm{CO} + \\mathrm{O_2}",
      },
      {
        label: "Cathode Half-Reaction",
        tex: "\\mathrm{CO_2} + 2e^- \\longrightarrow \\mathrm{CO} + \\mathrm{O^{2-}}",
      },
      {
        label: "Anode Half-Reaction",
        tex: "2\\,\\mathrm{O^{2-}} \\longrightarrow \\mathrm{O_2} + 4e^-",
      },
    ],
    button: "Read Article",
  },
  {
    tag: "Martian Atmosphere",
    title: "Mars' air is 95% CO₂ — a problem and a resource at the same time.",
    summary:
      "Earth's atmosphere is only 0.04% CO₂. Mars' is 95.3%. That extreme difference makes Mars essentially unusable for human respiration but extraordinarily rich in carbon and oxygen atoms already present in the local environment. The thin Martian air sits at an average pressure of just 0.6 kPa — roughly 0.6% of Earth sea-level pressure — which means large volumes must be processed to extract meaningful oxygen. Temperature electrolysis efficiency and compression work are the key energy costs any future ISRU plant must minimise.",
    image: "https://i.sstatic.net/xvnnE.jpg",
    formulas: [
      {
        label: "Mars Atmospheric Composition",
        tex: "\\text{Mars Air} \\approx 95.3\\%\\;\\mathrm{CO_2},\\;2.7\\%\\;\\mathrm{N_2},\\;1.6\\%\\;\\mathrm{Ar}",
      },
      {
        label: "Ideal Gas — Volume Needed per kg O₂",
        tex: "V = \\frac{nRT}{P} \\quad \\Rightarrow \\quad V_{\\mathrm{Mars}} \\approx 167\\times V_{\\mathrm{Earth}}",
      },
      {
        label: "Faraday's Law of Electrolysis",
        tex: "m = \\frac{M\\,I\\,t}{z\\,F}",
      },
    ],
    button: "Read Article",
  },
  {
    tag: "Scaling to Human Mission",
    title: "A crew of six needs ~1 kg of O₂ per day — MOXIE produced 0.01 kg per hour.",
    summary:
      "MOXIE was a technology demonstrator the size of a car battery. A full-scale MOXIE-derived plant for a six-person Mars crew would need to produce roughly 25 metric tons of oxygen per year for breathing and rocket propellant return. Engineers at MIT and NASA estimate the reactor would need to be about 200× larger, require a dedicated nuclear or large solar power source in the 10–25 kW range, and operate continuously for two to three years before crew arrival. The oxygen would be stored as liquid O₂ at −183 °C for use as rocket oxidizer on the return trip.",
    image:
      "https://media.cnn.com/api/v1/images/stellar/prod/210218165113-07-mars-perseverance.jpg?q=w_2000,h_1333,x_0,y_0,c_fill",
    formulas: [
      {
        label: "Daily O₂ Need per Crew Member",
        tex: "\\dot{m}_{\\mathrm{O_2}} \\approx 0.84\\;\\mathrm{kg\\,person^{-1}\\,day^{-1}}",
      },
      {
        label: "Return Propellant O₂ Mass (LOX)",
        tex: "m_{\\mathrm{LOX}} \\approx 7\\;\\mathrm{t} \\;\\text{(ascent stage, bi-propellant)}",
      },
      {
        label: "Electrolysis Power Requirement",
        tex: "P = \\frac{\\Delta G_{\\mathrm{rxn}}}{\\eta_{\\mathrm{cell}}} \\cdot \\dot{n}_{\\mathrm{O_2}}",
      },
    ],
    button: "Read Article",
  },
  {
    tag: "Sabatier & Beyond",
    title: "Combining CO₂ with hydrogen unlocks methane fuel and more water on Mars.",
    summary:
      "The Sabatier reaction pairs CO₂ with hydrogen (brought from Earth or extracted from Martian water ice) to produce methane and water. Methane is SpaceX Starship's chosen propellant — closing the loop for a fully in-situ Mars fuel cycle. The water byproduct can be electrolysed again into hydrogen (recycled) and oxygen (breathable). Combining MOXIE-style CO₂ electrolysis with Sabatier processing creates a closed-loop life support and propellant production system that dramatically reduces what needs to be launched from Earth.",
    image:
      "https://static.scientificamerican.com/sciam/cache/file/A892B9E7-BB81-46AC-97F0708055CDF170_source.jpeg",
    formulas: [
      {
        label: "Sabatier Reaction",
        tex: "\\mathrm{CO_2} + 4\\,\\mathrm{H_2} \\xrightarrow{\\text{catalyst, 300–400°C}} \\mathrm{CH_4} + 2\\,\\mathrm{H_2O}",
      },
      {
        label: "Water Electrolysis (H₂ Recovery)",
        tex: "2\\,\\mathrm{H_2O} \\xrightarrow{\\text{electrolysis}} 2\\,\\mathrm{H_2} + \\mathrm{O_2}",
      },
      {
        label: "Net Closed-Loop Cycle",
        tex: "\\mathrm{CO_2} + 2\\,\\mathrm{H_2O} \\xrightarrow{\\text{ISRU}} \\mathrm{CH_4} + 2\\,\\mathrm{O_2}",
      },
    ],
    button: "Read Article",
  },
];

const chemRefFormulas = [
  { label: "Gibbs Free Energy", tex: "\\Delta G = \\Delta H - T\\Delta S" },
  { label: "Nernst Equation", tex: "E = E^\\circ - \\frac{RT}{nF}\\ln Q" },
  { label: "Cell Potential", tex: "\\Delta G = -nFE_{\\mathrm{cell}}" },
  { label: "Enthalpy of CO₂ Split", tex: "\\Delta H^\\circ_{\\mathrm{rxn}} \\approx +283\\;\\mathrm{kJ\\,mol^{-1}}" },
  { label: "Faraday Constant", tex: "F = 96{,}485\\;\\mathrm{C\\,mol^{-1}}" },
  { label: "Oxygen Molar Mass", tex: "M_{\\mathrm{O_2}} = 31.998\\;\\mathrm{g\\,mol^{-1}}" },
  { label: "Arrhenius Equation", tex: "k = A\\,e^{-E_a/RT}" },
  { label: "Solid Oxide Efficiency", tex: "\\eta_{\\mathrm{SOEC}} = \\frac{\\Delta G}{\\Delta H} \\approx 0.75\\text{–}0.85" },
];

const chemistryTopics = [
  {
    title: "Solid Oxide Electrolysis",
    tex: "\\mathrm{CO_2} + 2e^- \\rightarrow \\mathrm{CO} + \\mathrm{O^{2-}}",
    text: "MOXIE uses a solid oxide electrolysis cell (SOEC) made of yttria-stabilised zirconia. At 800 °C, oxygen ions conduct through the ceramic lattice to the anode, where they combine and release as O₂. The high temperature dramatically lowers the voltage needed to drive the reaction.",
  },
  {
    title: "Thermodynamic Barrier",
    tex: "\\Delta G^\\circ = +257\\;\\mathrm{kJ\\,mol^{-1}}",
    text: "Splitting CO₂ is thermodynamically uphill. At room temperature it is entirely non-spontaneous. Heat reduces the Gibbs free energy barrier and lowers the minimum voltage required, which is why SOEC reactors operate at extreme temperatures — the energy cost per mole of O₂ produced drops sharply above 700 °C.",
  },
  {
    title: "Minimum Cell Voltage",
    tex: "V_{\\min} = \\frac{\\Delta G}{nF} = \\frac{257{,}000}{2 \\times 96485} \\approx 1.33\\;\\mathrm{V}",
    text: "At standard conditions, at least 1.33 V must be applied across the electrolysis cell to force the CO₂-splitting reaction. Real cells require 1.5–2.0 V due to overpotentials from electrode resistance, gas diffusion losses, and ohmic heating in the electrolyte.",
  },
  {
    title: "CO Oxidation Safety",
    tex: "2\\,\\mathrm{CO} + \\mathrm{O_2} \\rightarrow 2\\,\\mathrm{CO_2}\\quad \\Delta H < 0",
    text: "The CO produced as a by-product at the cathode is toxic and must be managed carefully. On Mars, the CO can be vented (the atmosphere already contains trace CO), catalytically oxidised back to CO₂, or collected as a chemical feedstock for other synthesis reactions.",
  },
  {
    title: "Water Ice Electrolysis",
    tex: "2\\,\\mathrm{H_2O} \\rightarrow 2\\,\\mathrm{H_2} + \\mathrm{O_2}\\quad E^\\circ = -1.23\\;\\mathrm{V}",
    text: "Mars holds vast subsurface water ice deposits and surface frost. Melting and electrolyzing this ice produces both oxygen and hydrogen — the hydrogen can then feed the Sabatier reactor to make methane fuel. Water electrolysis requires a lower temperature than CO₂ splitting and is more energy-efficient per mole of O₂.",
  },
  {
    title: "Oxygen Liquefaction",
    tex: "T_{\\mathrm{liq}}(\\mathrm{O_2}) = 90.2\\;\\mathrm{K} = -183\\;^\\circ\\mathrm{C}",
    text: "Oxygen produced on Mars must be liquefied for compact storage as rocket propellant (LOX). On Mars, ambient temperatures near the poles can drop to 150 K in winter, providing a natural cold sink. Active refrigeration using a Joule-Thomson cycle still requires significant power — typically 0.5–1 kW per kg of LOX produced per day.",
  },
  {
    title: "Power Budget",
    tex: "P_{\\mathrm{total}} = \\frac{\\dot{m}_{\\mathrm{O_2}} \\cdot \\Delta H_{\\mathrm{rxn}}}{M_{\\mathrm{O_2}} \\cdot \\eta}",
    text: "A full-scale ISRU plant producing 1 kg O₂/hour needs roughly 7–10 kW of continuous electrical power for electrolysis alone, plus additional power for compression, heating, and liquefaction. A dedicated fission surface power system (like NASA's Kilopower project) is the baseline energy source.",
  },
  {
    title: "Atmospheric Pressure Effect",
    tex: "P_{\\mathrm{Mars}} \\approx 0.006\\;\\mathrm{atm} \\approx 610\\;\\mathrm{Pa}",
    text: "The ultra-low Martian pressure means CO₂ must be compressed before entering the electrolysis reactor to achieve useful reaction rates. Compressor work adds to the energy budget and introduces mechanical complexity. Efficient scroll or centrifugal compressors operating at low temperature and pressure are an active area of Mars ISRU engineering research.",
  },
];

const biologyTopics = [
  {
    title: "Human O₂ Consumption",
    tex: "\\dot{V}_{\\mathrm{O_2,rest}} \\approx 0.25\\;\\mathrm{L\\,min^{-1}}",
    text: "At rest, a human consumes about 250 mL of O₂ per minute and exhales roughly 200 mL of CO₂. During moderate activity this rises to 1–2 L/min. Any Mars habitat life-support system must continuously supply and replenish breathable air for the entire crew across a mission lasting up to 30 months.",
  },
  {
    title: "CO Toxicity Threshold",
    tex: "\\mathrm{IDLH_{CO}} = 1{,}200\\;\\mathrm{ppm}",
    text: "Carbon monoxide — the MOXIE by-product — is immediately dangerous to life at 1,200 ppm. Even chronic low-level exposure (>50 ppm) causes headaches and cognitive impairment. Any habitat gas loop must include CO scrubbers and continuous atmospheric monitoring sensors to prevent contamination from electrolysis exhaust.",
  },
  {
    title: "Cabin Atmosphere Target",
    tex: "P_{\\mathrm{O_2}} \\approx 21\\;\\mathrm{kPa},\\;P_{\\mathrm{total}} \\approx 70\\text{–}101\\;\\mathrm{kPa}",
    text: "NASA habitats typically target a partial pressure of oxygen around 21 kPa (equivalent to sea level) in total cabin pressure of 70–101 kPa, filled out with nitrogen or argon. Mars-produced O₂ would feed this system; N₂ or Ar could be extracted from the Martian atmosphere to make up the balance.",
  },
  {
    title: "CO₂ Scrubbing — CDRA",
    tex: "\\mathrm{CO_2} + 2\\,\\mathrm{LiOH} \\rightarrow \\mathrm{Li_2CO_3} + \\mathrm{H_2O}",
    text: "Exhaled CO₂ must be scrubbed from cabin air continuously. The ISS uses a Carbon Dioxide Removal Assembly (CDRA) with zeolite beds. On Mars, captured CO₂ could feed directly into the MOXIE-type electrolysis loop — closing the life-support cycle and recovering the oxygen originally consumed by the crew.",
  },
];

// ─── Component ─────────────────────────────────────────────────────────────
export default function CO2toO2Mars() {
  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#f5f0e8" }}>

      {/* ── HERO ── */}
      <section
        style={{
          position: "relative",
          height: "clamp(480px, 70vh, 780px)",
          display: "flex",
          alignItems: "flex-end",
          overflow: "hidden",
        }}
      >
        <img
          src={heroImage}
          alt="Perseverance rover on Mars surface"
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover",
            filter: "brightness(0.45) saturate(0.7)",
          }}
        />
        {/* Red-orange Martian gradient overlay */}
        <div
          style={{
            position: "absolute", inset: 0,
            background:
              "linear-gradient(170deg, rgba(80,30,10,0.55) 0%, rgba(10,8,20,0.82) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            padding: "0 clamp(1.25rem, 6vw, 4rem) clamp(2.5rem, 5vw, 4rem)",
            maxWidth: "860px",
          }}
        >
          <p
            style={{
              fontSize: "0.58rem", letterSpacing: "0.38em",
              textTransform: "uppercase", color: "#e07a3a",
              marginBottom: "1.1rem",
            }}
          >
            Chemistry in Space &nbsp;/&nbsp; Mars ISRU
          </p>
          <h1
            style={{
              fontSize: "clamp(2rem, 5.5vw, 4rem)", fontWeight: 400,
              color: "#f5ede0", lineHeight: 1.12, letterSpacing: "-0.02em",
              marginBottom: "1.4rem",
            }}
          >
            Can We Turn CO₂ to O₂ on Mars?
          </h1>
          <p
            style={{
              fontSize: "clamp(0.95rem, 1.5vw, 1.15rem)",
              lineHeight: 1.8, color: "rgba(245,237,224,0.72)",
              maxWidth: "640px",
            }}
          >
            Mars' atmosphere is 95% CO₂. NASA's MOXIE experiment on Perseverance
            already proved small-scale conversion is possible. Explore the
            electrolysis chemistry that could one day let humans breathe on Mars.
          </p>
        </div>
      </section>

      {/* ── INTRO STATS STRIP ── */}
      <section
        style={{
          background: "#0e1018",
          padding: "2.5rem clamp(1.25rem, 6vw, 4rem)",
          borderBottom: "1px solid rgba(224,122,58,0.18)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            display: "flex",
            gap: "clamp(2rem,5vw,4rem)",
            flexWrap: "wrap",
            alignItems: "flex-start",
            justifyContent: "space-between",
          }}
        >
          <div style={{ maxWidth: "520px" }}>
            <p style={{ fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#e07a3a", marginBottom: "0.8rem" }}>
              Why This Matters
            </p>
            <h2 style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)", fontWeight: 400, color: "#f5ede0", lineHeight: 1.3, marginBottom: "1rem" }}>
              In-situ oxygen production eliminates the biggest mass penalty of a Mars mission.
            </h2>
            <p style={{ fontSize: "0.9rem", lineHeight: 1.85, color: "rgba(245,237,224,0.55)", fontFamily: "'Georgia', serif" }}>
              Launching liquid oxygen from Earth to Mars consumes enormous propellant mass.
              Manufacturing it locally from Martian CO₂ is the key enabling technology
              for affordable, repeatable human access to Mars.
            </p>
          </div>
          <div style={{ display: "flex", gap: "clamp(1.5rem,4vw,3.5rem)", flexWrap: "wrap", borderTop: "1px solid rgba(224,122,58,0.18)", paddingTop: "1.5rem" }}>
            {[
              ["95.3%", "CO₂ in Mars air"],
              ["10 g/hr", "MOXIE O₂ output"],
              ["800 °C", "Reactor temperature"],
              ["~25 t", "O₂ needed per crew/year"],
            ].map(([num, label]) => (
              <div key={label}>
                <p style={{ fontSize: "1.7rem", color: "#e07a3a", lineHeight: 1, marginBottom: "0.4rem" }}>{num}</p>
                <p style={{ fontSize: "0.62rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(245,237,224,0.45)" }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHEMISTRY STORIES ── */}
      <section style={{ background: "#ffffff", padding: "5rem clamp(1.25rem, 5vw, 2.5rem)" }}>
        <div style={{ marginBottom: "3rem", maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#8d4a1a", marginBottom: "0.75rem" }}>
            Chemistry Involved
          </p>
          <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 400, color: "#111", lineHeight: 1.2 }}>
            The reactions, experiments, and engineering required to breathe on Mars.
          </h2>
        </div>
        <div style={{ maxWidth: "1200px", display: "flex", flexDirection: "column" }}>
          {chemStories.map((story, i) => (
            <article
              key={story.tag}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 400px), 1fr))",
                gap: "clamp(1.5rem, 4vw, 3rem)",
                alignItems: "center",
                padding: "3.5rem 0",
                borderTop: "1px solid rgba(0,0,0,0.1)",
                borderBottom: i === chemStories.length - 1 ? "1px solid rgba(0,0,0,0.1)" : "none",
              }}
            >
              {i % 2 !== 0 && (
                <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                  <img
                    src={story.image}
                    alt={story.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
              )}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <p style={{ fontSize: "0.62rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#8d4a1a" }}>{story.tag}</p>
                <h3 style={{ fontSize: "clamp(1.3rem, 2.5vw, 2rem)", fontWeight: 400, color: "#111", lineHeight: 1.25, letterSpacing: "-0.01em" }}>{story.title}</h3>
                <p style={{ fontSize: "0.95rem", lineHeight: 1.85, color: "rgba(0,0,0,0.62)", fontFamily: "'Georgia', serif" }}>{story.summary}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginTop: "0.25rem" }}>
                  {story.formulas.map((f) => (
                    <div key={f.label} style={{ padding: "1rem 1.25rem", background: "rgba(0,0,0,0.03)", borderLeft: "2px solid rgba(141,74,26,0.75)" }}>
                      <p style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#8d4a1a", marginBottom: "0.6rem" }}>{f.label}</p>
                      <BlockFormula tex={f.tex} color="#1a0c04" />
                    </div>
                  ))}
                </div>
                <div>
                  <button
                    style={{
                      padding: "0.75rem 1.75rem", background: "transparent",
                      color: "#111", border: "1px solid rgba(0,0,0,0.2)",
                      borderRadius: "2px", fontSize: "0.65rem",
                      letterSpacing: "0.22em", textTransform: "uppercase",
                      cursor: "pointer", marginTop: "0.5rem",
                    }}
                  >
                    {story.button}
                  </button>
                </div>
              </div>
              {i % 2 === 0 && (
                <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                  <img
                    src={story.image}
                    alt={story.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* ── REFERENCE FORMULA GRID ── */}
      <section
        style={{
          background: "#0e1018",
          padding: "4rem clamp(1.25rem, 5vw, 2.5rem)",
          borderTop: "1px solid rgba(224,122,58,0.12)",
          borderBottom: "1px solid rgba(224,122,58,0.12)",
        }}
      >
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#e07a3a", marginBottom: "0.75rem" }}>
            Reference Equations
          </p>
          <h2 style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 400, color: "#f5ede0", lineHeight: 1.25, marginBottom: "2.5rem", maxWidth: "640px" }}>
            The electrochemical and thermodynamic equations every Mars ISRU engineer reaches for.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))",
              gap: "1px",
              border: "1px solid rgba(224,122,58,0.1)",
            }}
          >
            {chemRefFormulas.map((f) => (
              <div
                key={f.label}
                style={{
                  padding: "1.75rem 1.5rem",
                  background: "rgba(255,255,255,0.02)",
                  borderRight: "1px solid rgba(224,122,58,0.08)",
                  borderBottom: "1px solid rgba(224,122,58,0.08)",
                }}
              >
                <p style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(224,122,58,0.65)", marginBottom: "0.85rem" }}>{f.label}</p>
                <BlockFormula tex={f.tex} color="#f5ede0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHEMISTRY DEEP DIVE GRID ── */}
      <section style={{ background: "#080a12", padding: "5rem clamp(1.25rem, 5vw, 2.5rem)" }}>
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#e07a3a", marginBottom: "1rem" }}>
            Chemistry Deep Dive
          </p>
          <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.6rem)", fontWeight: 400, color: "#f5ede0", lineHeight: 1.25, marginBottom: "3rem", maxWidth: "640px" }}>
            The electrochemistry, thermodynamics, and engineering that make Martian oxygen production possible.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
              gap: "1px",
              border: "1px solid rgba(224,122,58,0.12)",
            }}
          >
            {chemistryTopics.map((topic) => (
              <div
                key={topic.title}
                style={{
                  padding: "2rem 1.75rem",
                  background: "rgba(255,255,255,0.02)",
                  borderRight: "1px solid rgba(224,122,58,0.1)",
                  borderBottom: "1px solid rgba(224,122,58,0.1)",
                }}
              >
                <h3 style={{ fontSize: "1.1rem", fontWeight: 400, color: "#f5ede0", marginBottom: "0.75rem", lineHeight: 1.3 }}>{topic.title}</h3>
                <div
                  style={{
                    padding: "0.75rem 1rem",
                    background: "rgba(224,122,58,0.06)",
                    borderLeft: "2px solid rgba(224,122,58,0.5)",
                    marginBottom: "1rem",
                    overflowX: "auto",
                  }}
                >
                  <BlockFormula tex={topic.tex} color="#e07a3a" />
                </div>
                <p style={{ fontSize: "0.86rem", lineHeight: 1.8, color: "rgba(245,237,224,0.54)" }}>{topic.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BIOLOGY / LIFE SUPPORT ── */}
      <section style={{ background: "#f5f0e8", padding: "5rem clamp(1.25rem, 5vw, 2.5rem)" }}>
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#8d4a1a", marginBottom: "1rem" }}>
            Biology &amp; Life Support
          </p>
          <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.6rem)", fontWeight: 400, color: "#1a0c04", marginBottom: "3rem", lineHeight: 1.2, maxWidth: "640px" }}>
            Human physiology sets hard requirements that the ISRU chemistry must meet, continuously.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
              gap: "1.5rem",
            }}
          >
            {biologyTopics.map((topic) => (
              <div
                key={topic.title}
                style={{
                  padding: "2rem 1.75rem",
                  background: "#ffffff",
                  border: "1px solid rgba(26,12,4,0.08)",
                }}
              >
                <h3 style={{ fontSize: "1.1rem", fontWeight: 400, color: "#1a0c04", marginBottom: "0.75rem", lineHeight: 1.3 }}>{topic.title}</h3>
                <div
                  style={{
                    padding: "0.75rem 1rem",
                    background: "rgba(141,74,26,0.05)",
                    borderLeft: "2px solid rgba(141,74,26,0.5)",
                    marginBottom: "1rem",
                    overflowX: "auto",
                  }}
                >
                  <BlockFormula tex={topic.tex} color="#6b2a0a" />
                </div>
                <p style={{ fontSize: "0.88rem", lineHeight: 1.85, color: "rgba(26,12,4,0.65)" }}>{topic.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA ── */}
      <section
        style={{
          background: "#0e1018",
          padding: "4.5rem clamp(1.25rem, 6vw, 4rem)",
          borderTop: "1px solid rgba(224,122,58,0.15)",
        }}
      >
        <div style={{ maxWidth: "720px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.35em", textTransform: "uppercase", color: "#e07a3a", marginBottom: "1rem" }}>
            Continue Exploring
          </p>
          <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.6rem)", fontWeight: 400, color: "#f5ede0", lineHeight: 1.25, marginBottom: "1.5rem" }}>
            The chemistry of Mars is only the beginning.
          </h2>
          <p style={{ fontSize: "0.95rem", lineHeight: 1.85, color: "rgba(245,237,224,0.55)", marginBottom: "2rem", fontFamily: "'Georgia', serif" }}>
            From the sulfuric acid clouds of Venus to the hydrocarbon lakes of Titan,
            every world in the solar system offers a unique chemistry to decode.
            Explore the full series on chemistry in space.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <button
              style={{
                padding: "0.9rem 2.2rem", background: "#e07a3a",
                color: "#fff", border: "none", borderRadius: "2px",
                fontSize: "0.68rem", letterSpacing: "0.2em",
                textTransform: "uppercase", cursor: "pointer",
              }}
            >
              Next Article
            </button>
            <button
              style={{
                padding: "0.9rem 2.2rem", background: "transparent",
                color: "#f5ede0", border: "1px solid rgba(245,237,224,0.25)",
                borderRadius: "2px", fontSize: "0.68rem",
                letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer",
              }}
            >
              Browse Topics
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}