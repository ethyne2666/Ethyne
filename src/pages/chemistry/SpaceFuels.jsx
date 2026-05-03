import katex from "katex";
import "katex/dist/katex.min.css";

// ─── KaTeX helper ───────────────────────────────────────────────────────────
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

// ─── Data ───────────────────────────────────────────────────────────────────
const heroImage =
  "https://www.marketresearchintellect.com/images/blogs/fueling-the-cosmos-key-developments-and-opportunities-in-the-rocket-fuel-market.webp";

const fuelStories = [
  {
    tag: "Liquid Hydrogen & Liquid Oxygen (LH₂/LOX)",
    title: "The most energy-dense propellant combination ever flown — pure chemistry at cryogenic extremes.",
    summary:
      "LH₂/LOX is the highest-performing chemical rocket propellant in operational use. Hydrogen burns at roughly 3,300 K, producing only water vapor as exhaust — the cleanest combustion possible. The challenge is density: liquid hydrogen is so light that tanks must be enormous, and it must be stored below −253 °C. The Space Shuttle Main Engine and the RS-25 (now on SLS) both run on LH₂/LOX, achieving specific impulse above 450 s in vacuum. Cost runs $2–6 per kg of LH₂ for industrial supply, though aerospace-grade costs considerably more due to purity and handling.",
    image:
      "https://www.nasa.gov/wp-content/uploads/2023/03/img_0505a_0.jpg",
    formulas: [
      { label: "Combustion Reaction", tex: "2\\,\\text{H}_2 + \\text{O}_2 \\longrightarrow 2\\,\\text{H}_2\\text{O} + \\text{heat}" },
      { label: "Mixture Ratio (O/F by mass)", tex: "r = \\frac{\\dot{m}_{O_2}}{\\dot{m}_{H_2}} \\approx 6.0" },
      { label: "Specific Impulse (vacuum)", tex: "I_{sp} \\approx 450\\text{--}460\\;\\text{s}" },
    ],
    cost: "$2–6 / kg (LH₂, industrial)",
    where: "Air Products, Linde, Air Liquide — supplied to NASA, ESA, ISRO launch sites",
  },
  {
    tag: "RP-1 & Liquid Oxygen (Kerosene/LOX)",
    title: "Dense, storable, and cheap — the workhorse propellant behind Falcon 9, Saturn V, and Soyuz.",
    summary:
      "RP-1 is a highly refined kerosene — essentially a mixture of C₁₂ hydrocarbons — burned with liquid oxygen. It is denser than liquid hydrogen, which means smaller, lighter tanks for the same propellant mass. This is why Falcon 9's first stage uses Merlin engines on RP-1/LOX: the density advantage outweighs the Isp deficit at sea level. RP-1 is stable at room temperature (unlike cryogenic fuels), simplifying ground handling. Combustion produces CO₂ and H₂O. Cost is roughly $1–3 per litre, making it among the cheapest liquid propellants available.",
    image:
      "https://www.marketresearchintellect.com/images/blogs/fueling-the-cosmos-key-developments-and-opportunities-in-the-rocket-fuel-market.webp",
    formulas: [
      { label: "Approximate Combustion (C₁₂H₂₄ surrogate)", tex: "\\text{C}_{12}\\text{H}_{24} + 18\\,\\text{O}_2 \\longrightarrow 12\\,\\text{CO}_2 + 12\\,\\text{H}_2\\text{O}" },
      { label: "Mixture Ratio (O/F by mass)", tex: "r = \\frac{\\dot{m}_{\\text{LOX}}}{\\dot{m}_{\\text{RP-1}}} \\approx 2.56" },
      { label: "Specific Impulse (sea level)", tex: "I_{sp} \\approx 282\\;\\text{s}\\;(\\text{Merlin 1D})" },
    ],
    cost: "$1–3 / litre (RP-1, bulk)",
    where: "Calumet Specialty Products, Shell — supplied to SpaceX, ULA, Roscosmos facilities",
  },
  {
    tag: "Liquid Methane & LOX (CH₄/LOX)",
    title: "The next-generation propellant: manufacturable on Mars, cleaner than kerosene, denser than hydrogen.",
    summary:
      "Methane sits between RP-1 and LH₂ in almost every metric — denser than hydrogen for compact tanks, cleaner than kerosene to prevent engine coking, and producible on Mars via the Sabatier reaction from CO₂ and H₂. This is why SpaceX chose it for Raptor (Starship), and why NASA's MOXIE experiments matter for future fueling. Methane must be stored below −161 °C but is far easier to handle than liquid hydrogen. Raptor engines achieve chamber pressures above 300 bar — the highest ever in a production engine.",
    image:
      "https://www.nasa.gov/wp-content/uploads/2023/03/img_0505a_0.jpg",
    formulas: [
      { label: "Combustion Reaction", tex: "\\text{CH}_4 + 2\\,\\text{O}_2 \\longrightarrow \\text{CO}_2 + 2\\,\\text{H}_2\\text{O}" },
      { label: "Sabatier (Mars Production)", tex: "\\text{CO}_2 + 4\\,\\text{H}_2 \\longrightarrow \\text{CH}_4 + 2\\,\\text{H}_2\\text{O}" },
      { label: "Specific Impulse (vacuum)", tex: "I_{sp} \\approx 380\\text{--}380\\;\\text{s}\\;(\\text{Raptor})" },
    ],
    cost: "$0.15–0.50 / kg (industrial liquid methane)",
    where: "Industrial gas suppliers globally; future production: Mars ISRU systems",
  },
  {
    tag: "Solid Propellants (APCP)",
    title: "Simple, storable, and immensely powerful — solid rockets need no pumps, no plumbing.",
    summary:
      "Ammonium perchlorate composite propellant (APCP) is a castable solid oxidiser–fuel–binder mix. The Space Shuttle SRBs, Ariane 5 boosters, and virtually all ICBMs use solid propellants. Once ignited they cannot be throttled or shut off, which limits their role to boosters and upper stages. The grain geometry (star, wagon-wheel, finocyl) controls burn rate and thrust profile. Cost is roughly $4–8 per kg of propellant, and the finished segments are manufactured by a small number of licensed facilities worldwide.",
    image:
      "https://www.marketresearchintellect.com/images/blogs/fueling-the-cosmos-key-developments-and-opportunities-in-the-rocket-fuel-market.webp",
    formulas: [
      { label: "APCP Overall Reaction (simplified)", tex: "\\text{NH}_4\\text{ClO}_4 + \\text{Al} \\longrightarrow \\text{Al}_2\\text{O}_3 + \\text{HCl} + \\text{H}_2\\text{O} + \\text{N}_2" },
      { label: "Burn Rate Law", tex: "r = a\\, P_c^{\\,n}" },
      { label: "Specific Impulse (vacuum)", tex: "I_{sp} \\approx 265\\text{--}280\\;\\text{s}" },
    ],
    cost: "$4–8 / kg (APCP propellant mix)",
    where: "Northrop Grumman (Thiokol), ArianeGroup, ISRO SPROB — government-licensed facilities only",
  },
];

const chamberSections = [
  {
    title: "Propellant Tanks",
    icon: "⬡",
    text: "Cryogenic tanks store LOX at −183 °C and LH₂ at −253 °C under slight pressurisation. Tank walls use aluminium-lithium alloys or carbon-fibre composites to minimise mass. Autogenous pressurisation taps warm gas from heat exchangers to maintain ullage pressure without separate pressurant systems.",
    formula: { label: "Tank Pressurisation Requirement", tex: "P_{\\text{tank}} = P_{\\text{feed}} + \\Delta P_{\\text{lines}} + P_{\\text{dynamic}}" },
  },
  {
    title: "Turbopumps",
    icon: "⚙",
    text: "Turbopumps accelerate propellants from tank pressure (~3 bar) to combustion chamber pressure (100–300 bar) at flow rates of hundreds of kilograms per second. They are driven by a turbine spun by hot gas bled from the main chamber (gas generator cycle) or routed through (staged combustion cycle). Turbopump shaft speeds reach 30,000–40,000 RPM.",
    formula: { label: "Pump Power Required", tex: "P_{\\text{pump}} = \\frac{\\dot{m}\\,\\Delta P}{\\rho\\,\\eta}" },
  },
  {
    title: "Injector Plate",
    icon: "◎",
    text: "The injector atomises and mixes fuel and oxidiser as fine sprays or impinging jets. Good atomisation and mixing efficiency directly determine combustion efficiency. Injector patterns include like-on-like doublets, unlike doublets, triplets, and showerhead arrays. SpaceX Raptor uses a full-flow staged combustion injector with extreme mixing uniformity.",
    formula: { label: "Injection Velocity", tex: "v_{\\text{inj}} = \\sqrt{\\frac{2\\,\\Delta P_{\\text{inj}}}{\\rho}}" },
  },
  {
    title: "Combustion Chamber",
    icon: "🔥",
    text: "The main combustion chamber (MCC) is where propellants burn at pressures of 60–300 bar and temperatures of 3,000–3,600 K. Chamber walls are regeneratively cooled — fuel flows through thousands of milled channels before injection, absorbing heat from the chamber wall. L* (characteristic length) determines residence time and combustion completeness.",
    formula: { label: "Characteristic Velocity", tex: "c^* = \\frac{P_c \\cdot A_t}{\\dot{m}}" },
  },
  {
    title: "Nozzle (Throat & Bell)",
    icon: "▽",
    text: "Gas accelerates through the converging–diverging de Laval nozzle. At the throat, flow reaches Mach 1. In the diverging bell section it expands supersonically, converting thermal energy into directed kinetic energy. Nozzle area ratio (exit/throat) determines whether the engine is optimised for sea-level or vacuum operation.",
    formula: { label: "Exhaust Velocity (Ideal)", tex: "v_e = \\sqrt{\\frac{2\\gamma}{\\gamma-1}\\frac{R\\,T_c}{M}\\left[1-\\left(\\frac{P_e}{P_c}\\right)^{\\frac{\\gamma-1}{\\gamma}}\\right]}" },
  },
  {
    title: "Thrust Chamber Assembly",
    icon: "↑",
    text: "Thrust is the net reaction force from expelling mass at high velocity. It has two components: momentum thrust (ṁ·ve) and pressure thrust ((Pe−Pa)·Ae). Engines are gimballed to vector thrust for steering. Thrust vector control (TVC) angles typically ±8°–10° from the engine axis.",
    formula: { label: "Total Thrust Equation", tex: "F = \\dot{m}\\,v_e + (P_e - P_a)\\,A_e" },
  },
];

const combustionFormulas = [
  { label: "Adiabatic Flame Temperature (approx)", tex: "T_{\\text{ad}} = T_{\\text{reactants}} + \\frac{\\Delta H_{\\text{rxn}}}{\\sum n_i C_{p,i}}" },
  { label: "Mass Flow Rate", tex: "\\dot{m} = \\frac{F}{I_{sp}\\cdot g_0}" },
  { label: "Chamber Pressure from c*", tex: "P_c = \\frac{\\dot{m}\\cdot c^*}{A_t}" },
  { label: "Specific Impulse Definition", tex: "I_{sp} = \\frac{F}{\\dot{m}\\cdot g_0} = \\frac{v_e}{g_0}" },
  { label: "Nozzle Area Ratio", tex: "\\varepsilon = \\frac{A_e}{A_t}" },
  { label: "Heat Release Rate", tex: "\\dot{Q} = \\dot{m}\\cdot \\Delta H_c\\cdot \\eta_c" },
  { label: "Combustion Efficiency", tex: "\\eta_c = \\frac{c^*_{\\text{measured}}}{c^*_{\\text{theoretical}}}" },
  { label: "Propellant Mixture Ratio", tex: "O/F = \\frac{\\dot{m}_{\\text{oxidiser}}}{\\dot{m}_{\\text{fuel}}}" },
];

const comparisonData = [
  { fuel: "LH₂ / LOX",     isp: "450–460 s", temp: "3,300 K", cost: "$2–6/kg (LH₂)", density: "71 kg/m³",  pro: "Highest Isp", con: "Huge tanks, cryogenic" },
  { fuel: "RP-1 / LOX",    isp: "282–340 s", temp: "3,670 K", cost: "$1–3/L",         density: "820 kg/m³", pro: "Dense, cheap",  con: "Coking, CO₂ exhaust" },
  { fuel: "CH₄ / LOX",     isp: "363–380 s", temp: "3,500 K", cost: "$0.15–0.50/kg",  density: "423 kg/m³", pro: "Mars-producible", con: "Cryogenic storage" },
  { fuel: "APCP (Solid)",   isp: "265–280 s", temp: "3,400 K", cost: "$4–8/kg",        density: "1,750 kg/m³",pro: "Simple, storable", con: "No throttle/shutdown" },
  { fuel: "N₂O₄ / UDMH",   isp: "310–340 s", temp: "3,100 K", cost: "$30–60/kg",      density: "793 kg/m³", pro: "Storable, reliable", con: "Highly toxic" },
  { fuel: "Ion (Xenon)",    isp: "1,500–10,000 s", temp: "—",   cost: "$850–1,200/kg", density: "—",         pro: "Extreme efficiency", con: "Micro-thrust only" },
];

// ─── Page Component ─────────────────────────────────────────────────────────
export default function SpaceFuels() {
  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#080b14" }}>

      {/* ── HERO ── */}
      <section
        style={{
          position: "relative",
          minHeight: "42rem",
          display: "flex",
          alignItems: "flex-end",
          overflow: "hidden",
          borderBottom: "1px solid rgba(200,169,110,0.12)",
        }}
      >
        <img
          src={heroImage}
          alt="Space fuels"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", zIndex: 0 }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(8,11,20,0.48) 0%, rgba(8,11,20,0.18) 35%, rgba(8,11,20,0.84) 78%, rgba(8,11,20,1) 100%)", zIndex: 1 }} />
        <div style={{ position: "relative", zIndex: 2, padding: "0 clamp(1rem,5vw,2.5rem) 4.5rem", maxWidth: "980px" }}>
          <h1 style={{ fontSize: "clamp(2.2rem,5.8vw,5.2rem)", fontWeight: 400, lineHeight: 1.08, color: "#f0ece4", letterSpacing: "-0.015em", marginBottom: "1.6rem", maxWidth: "900px" }}>
            The chemistry that
            <br />
            <span style={{ fontStyle: "italic", color: "#c8a96e" }}>ignites, burns, and propels</span>
            <br />
            everything we send
            <br />
            beyond Earth.
          </h1>
          <p style={{ fontSize: "1.02rem", lineHeight: 1.82, color: "rgba(240,236,228,0.74)", maxWidth: "560px", marginBottom: "2.25rem" }}>
            From cryogenic hydrogen to solid aluminium composite — space fuels are the foundation of every mission. Understand the chemistry, costs, engineering, and combustion science behind each propellant.
          </p>
          <div style={{ display: "flex", gap: "clamp(1.5rem,4vw,3rem)", flexWrap: "wrap", borderTop: "1px solid rgba(200,169,110,0.22)", paddingTop: "1.8rem" }}>
            {[["4","Propellant types"],["8","Chamber systems"],["8","Combustion formulas"],["6","Fuels compared"]].map(([num, label]) => (
              <div key={label}>
                <p style={{ fontSize: "1.7rem", color: "#c8a96e", lineHeight: 1, marginBottom: "0.42rem" }}>{num}</p>
                <p style={{ fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(240,236,228,0.5)" }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FUEL STORIES ── */}
      <section style={{ background: "#ffffff", padding: "5rem clamp(1rem,5vw,2.5rem)" }}>
        <div style={{ marginBottom: "3rem", maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "0.75rem" }}>Propellant Types</p>
          <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)", fontWeight: 400, color: "#111", lineHeight: 1.2 }}>Every major rocket propellant — its chemistry, cost, source, and performance explained.</h2>
        </div>
        <div style={{ maxWidth: "1200px", display: "flex", flexDirection: "column" }}>
          {fuelStories.map((story, i) => (
            <article
              key={story.tag}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 400px), 1fr))",
                gap: "clamp(1.5rem,4vw,3rem)",
                alignItems: "center",
                padding: "3.5rem 0",
                borderTop: "1px solid rgba(0,0,0,0.1)",
                borderBottom: i === fuelStories.length - 1 ? "1px solid rgba(0,0,0,0.1)" : "none",
              }}
            >
              {i % 2 !== 0 && (
                <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                  <img src={story.image} alt={story.tag} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
              )}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <p style={{ fontSize: "0.62rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#8d6e35" }}>{story.tag}</p>
                <h3 style={{ fontSize: "clamp(1.3rem,2.5vw,2rem)", fontWeight: 400, color: "#111", lineHeight: 1.25, letterSpacing: "-0.01em" }}>{story.title}</h3>
                <p style={{ fontSize: "0.95rem", lineHeight: 1.85, color: "rgba(0,0,0,0.62)", fontFamily: "'Georgia', serif" }}>{story.summary}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginTop: "0.25rem" }}>
                  {story.formulas.map((f) => (
                    <div key={f.label} style={{ padding: "1rem 1.25rem", background: "rgba(0,0,0,0.03)", borderLeft: "2px solid rgba(141,110,53,0.75)" }}>
                      <p style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "0.6rem" }}>{f.label}</p>
                      <BlockFormula tex={f.tex} color="#1a1208" />
                    </div>
                  ))}
                </div>
                {/* Cost + Where */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginTop: "0.5rem" }}>
                  <div style={{ padding: "1rem", background: "rgba(141,110,53,0.06)", border: "1px solid rgba(141,110,53,0.15)" }}>
                    <p style={{ fontSize: "0.52rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "0.4rem" }}>Cost</p>
                    <p style={{ fontSize: "0.82rem", color: "#1a1208", lineHeight: 1.5 }}>{story.cost}</p>
                  </div>
                  <div style={{ padding: "1rem", background: "rgba(141,110,53,0.06)", border: "1px solid rgba(141,110,53,0.15)" }}>
                    <p style={{ fontSize: "0.52rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "0.4rem" }}>Where to Buy</p>
                    <p style={{ fontSize: "0.82rem", color: "#1a1208", lineHeight: 1.5 }}>{story.where}</p>
                  </div>
                </div>
              </div>
              {i % 2 === 0 && (
                <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                  <img src={story.image} alt={story.tag} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* ── INSIDE THE ROCKET: CHAMBER BREAKDOWN ── */}
      <section style={{ background: "#080b14", padding: "5rem clamp(1rem,5vw,2.5rem)", borderTop: "1px solid rgba(200,169,110,0.12)" }}>
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "1rem" }}>Inside the Rocket</p>
          <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.6rem)", fontWeight: 400, color: "#f0ece4", lineHeight: 1.25, marginBottom: "1rem", maxWidth: "680px" }}>Every chamber, pump, and nozzle — how the engine turns propellant into thrust.</h2>
          <p style={{ fontSize: "0.95rem", lineHeight: 1.85, color: "rgba(240,236,228,0.54)", maxWidth: "700px", marginBottom: "3rem" }}>
            A liquid rocket engine is a precision chemical reactor operating at temperatures and pressures that would destroy most industrial equipment. Each subsystem has a distinct role in converting stored chemical energy into directed thrust.
          </p>

          {/* Flow diagram strip */}
          <div style={{ display: "flex", alignItems: "center", gap: "0", overflowX: "auto", marginBottom: "3rem", padding: "1.5rem 0", borderTop: "1px solid rgba(200,169,110,0.12)", borderBottom: "1px solid rgba(200,169,110,0.12)" }}>
            {chamberSections.map((s, i) => (
              <div key={s.title} style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                <div style={{ textAlign: "center", padding: "0 1.25rem" }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: "0.4rem" }}>{s.icon}</div>
                  <p style={{ fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#c8a96e", whiteSpace: "nowrap" }}>{s.title}</p>
                </div>
                {i < chamberSections.length - 1 && (
                  <div style={{ fontSize: "1.2rem", color: "rgba(200,169,110,0.35)", flexShrink: 0 }}>→</div>
                )}
              </div>
            ))}
          </div>

          {/* Chamber detail cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))", gap: "1px", border: "1px solid rgba(200,169,110,0.12)" }}>
            {chamberSections.map((s) => (
              <div key={s.title} style={{ padding: "2rem 1.75rem", background: "rgba(255,255,255,0.02)", borderRight: "1px solid rgba(200,169,110,0.1)", borderBottom: "1px solid rgba(200,169,110,0.1)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.85rem" }}>
                  <span style={{ fontSize: "1.4rem" }}>{s.icon}</span>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 400, color: "#f0ece4", lineHeight: 1.3 }}>{s.title}</h3>
                </div>
                <div style={{ padding: "0.75rem 1rem", background: "rgba(200,169,110,0.06)", borderLeft: "2px solid rgba(200,169,110,0.5)", marginBottom: "1rem" }}>
                  <p style={{ fontSize: "0.52rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(200,169,110,0.65)", marginBottom: "0.5rem" }}>{s.formula.label}</p>
                  <BlockFormula tex={s.formula.tex} color="#c8a96e" />
                </div>
                <p style={{ fontSize: "0.86rem", lineHeight: 1.8, color: "rgba(240,236,228,0.54)" }}>{s.text}</p>
              </div>
            ))}
          </div>

          {/* Rocket cutaway image */}
          <div style={{ marginTop: "3rem", borderRadius: "4px", overflow: "hidden", border: "1px solid rgba(200,169,110,0.15)" }}>
            <img
              src="https://www.nasa.gov/wp-content/uploads/2023/03/img_0505a_0.jpg"
              alt="Rocket fuel tank interior"
              style={{ width: "100%", maxHeight: "480px", objectFit: "cover", display: "block" }}
            />
            <div style={{ padding: "1rem 1.5rem", background: "rgba(8,11,20,0.9)" }}>
              <p style={{ fontSize: "0.62rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,169,110,0.55)" }}>NASA — Cryogenic propellant tank interior before integration</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW COMBUSTION HAPPENS ── */}
      <section style={{ background: "#f5f0e8", padding: "5rem clamp(1rem,5vw,2.5rem)" }}>
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "1rem" }}>Combustion Science</p>
          <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.6rem)", fontWeight: 400, color: "#1a1208", marginBottom: "1rem", lineHeight: 1.2, maxWidth: "680px" }}>How combustion actually happens inside a rocket engine — step by step.</h2>
          <p style={{ fontSize: "0.95rem", lineHeight: 1.85, color: "rgba(26,18,8,0.65)", maxWidth: "720px", marginBottom: "3rem" }}>
            Rocket combustion is not like burning a match. Propellants must be atomised into micron-scale droplets, vaporised, mixed at the molecular level, ignited, and sustained — all within milliseconds, at chamber pressures that would crush a submarine. The sequence below describes what happens between the injector plate and the nozzle exit.
          </p>

          {/* Step-by-step combustion flow */}
          {[
            { step: "01", title: "Atomisation", text: "Injector orifices shatter propellant streams into droplets of 50–200 μm diameter. Smaller droplets have more surface area per unit mass, dramatically accelerating the downstream vaporisation. Impinging jet injectors use opposing streams to collide and shatter — the angle and momentum ratio determines droplet size distribution." },
            { step: "02", title: "Vaporisation", text: "Droplets absorb heat from the surrounding hot gas and transition from liquid to vapour. This phase change consumes latent heat and locally cools the gas. Vaporisation rate governs how quickly propellants become available for gas-phase reactions. At high chamber pressures (>220 bar for LOX) propellants can enter transcritical regimes where surface tension vanishes." },
            { step: "03", title: "Mixing", text: "Fuel vapour and oxidiser vapour must reach stoichiometric proportions at the molecular scale. Turbulent mixing — driven by shear layers between injected streams — is the dominant mechanism. Under-mixing produces local fuel-rich and fuel-lean zones, reducing efficiency and creating hot spots that can damage chamber walls." },
            { step: "04", title: "Ignition", text: "An igniter (spark, torch, hypergolic slug, or resonance igniter) raises local temperature above the ignition threshold. For LH₂/LOX this is ~850 K; for RP-1/LOX ~530 K. Once ignition occurs, the flame front propagates through the mixed vapour zone and becomes self-sustaining, producing hot combustion products at 3,000–3,600 K." },
            { step: "05", title: "Sustained Combustion & Heat Release", text: "The burning zone produces CO₂, H₂O, CO, H₂, OH radicals, and other species depending on the O/F ratio. Energy release raises gas enthalpy which drives pressure. The chemical kinetics — governed by hundreds of elementary reactions — must proceed fast enough to complete within the chamber residence time (typically 2–10 ms)." },
            { step: "06", title: "Nozzle Expansion", text: "Hot high-pressure combustion products flow into the converging-diverging nozzle. Pressure drives acceleration through the throat to Mach 1, then supersonic expansion in the diverging bell converts enthalpy to kinetic energy. Exit velocities reach 3,000–4,500 m/s. The momentum of this exhaust, by Newton's third law, produces thrust." },
          ].map((step, i) => (
            <div
              key={step.step}
              style={{
                display: "grid",
                gridTemplateColumns: "4rem 1fr",
                gap: "2rem",
                padding: "2rem 0",
                borderTop: "1px solid rgba(26,18,8,0.1)",
                borderBottom: i === 5 ? "1px solid rgba(26,18,8,0.1)" : "none",
                alignItems: "start",
              }}
            >
              <div style={{ fontSize: "clamp(1.8rem,3vw,2.8rem)", fontWeight: 400, color: "rgba(141,110,53,0.35)", lineHeight: 1, fontStyle: "italic" }}>{step.step}</div>
              <div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 400, color: "#1a1208", marginBottom: "0.65rem" }}>{step.title}</h3>
                <p style={{ fontSize: "0.92rem", lineHeight: 1.85, color: "rgba(26,18,8,0.65)" }}>{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── COMBUSTION FORMULA REFERENCE ── */}
      <section style={{ background: "#0e1220", padding: "4rem clamp(1rem,5vw,2.5rem)", borderTop: "1px solid rgba(200,169,110,0.12)", borderBottom: "1px solid rgba(200,169,110,0.12)" }}>
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "0.75rem" }}>Combustion Formulas</p>
          <h2 style={{ fontSize: "clamp(1.4rem,2.5vw,2rem)", fontWeight: 400, color: "#f0ece4", lineHeight: 1.25, marginBottom: "2.5rem", maxWidth: "640px" }}>Essential equations every propulsion engineer uses to characterise combustion performance.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))", gap: "1px", border: "1px solid rgba(200,169,110,0.1)" }}>
            {combustionFormulas.map((f) => (
              <div key={f.label} style={{ padding: "1.75rem 1.5rem", background: "rgba(255,255,255,0.02)", borderRight: "1px solid rgba(200,169,110,0.08)", borderBottom: "1px solid rgba(200,169,110,0.08)" }}>
                <p style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(200,169,110,0.65)", marginBottom: "0.85rem" }}>{f.label}</p>
                <BlockFormula tex={f.tex} color="#f0ece4" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPARISON TABLE ── */}
      <section style={{ background: "#080b14", padding: "5rem clamp(1rem,5vw,2.5rem)" }}>
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "1rem" }}>Fuels Compared</p>
          <h2 style={{ fontSize: "clamp(1.4rem,2.5vw,2rem)", fontWeight: 400, color: "#f0ece4", lineHeight: 1.25, marginBottom: "2.5rem", maxWidth: "640px" }}>Side-by-side performance, cost, and density for every major propellant system.</h2>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "700px" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(200,169,110,0.3)" }}>
                  {["Propellant", "Isp", "Flame Temp", "Cost", "Density", "Advantage", "Drawback"].map((h) => (
                    <th key={h} style={{ padding: "0.85rem 1rem", textAlign: "left", fontSize: "0.55rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(200,169,110,0.65)", fontWeight: 400 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, i) => (
                  <tr key={row.fuel} style={{ borderBottom: "1px solid rgba(200,169,110,0.08)", background: i % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent" }}>
                    <td style={{ padding: "1rem", fontSize: "0.85rem", color: "#f0ece4", fontWeight: 400 }}>{row.fuel}</td>
                    <td style={{ padding: "1rem", fontSize: "0.82rem", color: "#c8a96e" }}>{row.isp}</td>
                    <td style={{ padding: "1rem", fontSize: "0.82rem", color: "rgba(240,236,228,0.6)" }}>{row.temp}</td>
                    <td style={{ padding: "1rem", fontSize: "0.82rem", color: "rgba(240,236,228,0.6)" }}>{row.cost}</td>
                    <td style={{ padding: "1rem", fontSize: "0.82rem", color: "rgba(240,236,228,0.6)" }}>{row.density}</td>
                    <td style={{ padding: "1rem", fontSize: "0.78rem", color: "rgba(200,169,110,0.8)" }}>{row.pro}</td>
                    <td style={{ padding: "1rem", fontSize: "0.78rem", color: "rgba(240,236,228,0.4)" }}>{row.con}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
}