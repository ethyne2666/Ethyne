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

function InlineFormula({ tex, color = "inherit" }) {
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
  "https://cdn.mos.cms.futurecdn.net/YxRYisJDPmj5yTaof6wPda.jpg";

const theorySections = [
  {
    tag: "Origin",
    title: "Before time itself — what the Big Bang actually was, and what it wasn't.",
    summary:
      "The Big Bang was not an explosion in space. It was an explosion of space itself. Around 13.8 billion years ago, all matter, energy, space, and time emerged from an infinitely dense, infinitely hot singularity. The universe didn't expand into pre-existing empty space — space itself stretched. In the first fractions of a second, temperatures exceeded 10³² Kelvin, and the four fundamental forces were unified into a single superforce. As the universe cooled, gravity separated first, followed by the strong nuclear force, then the electroweak force splitting into electromagnetism and the weak nuclear force — a cascade called symmetry breaking.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCKpTg7kLJTsQcETCLYgJ1vTWPZiCZWbNAnQ&s",
    formulas: [
      {
        label: "Planck Temperature — The Hottest Possible State",
        tex: "T_P = \\sqrt{\\frac{\\hbar c^5}{G k_B^2}} \\approx 1.416 \\times 10^{32}\\,\\text{K}",
      },
      {
        label: "Age of the Universe (Hubble Time Approximation)",
        tex: "t_H = \\frac{1}{H_0} \\approx \\frac{1}{67.4\\,\\text{km/s/Mpc}} \\approx 13.8 \\times 10^9\\,\\text{yr}",
      },
      {
        label: "Energy-Mass Equivalence at Singularity",
        tex: "E = mc^2",
      },
    ],
  },
  {
    tag: "Cosmic Inflation",
    title: "In 10⁻³² seconds, the universe grew by a factor of 10²⁶ — faster than light.",
    summary:
      "Proposed by Alan Guth in 1980, cosmic inflation describes a period of exponential expansion that occurred between roughly 10⁻³⁶ and 10⁻³² seconds after the Big Bang. In an almost incomprehensibly short interval, the universe expanded from a sub-atomic scale to roughly the size of a grapefruit — and the region that eventually became the observable universe was once smaller than a proton. Inflation explains three otherwise puzzling facts: the flatness of the universe (why its geometry is so close to Euclidean), the horizon problem (why regions of the sky that were never in causal contact have the same temperature), and the absence of magnetic monopoles predicted by early unification theories.",
    image: "https://miro.medium.com/0*ilCvbO8US6Hz-AKN",
    formulas: [
      {
        label: "Exponential Expansion During Inflation",
        tex: "a(t) \\propto e^{H_I\\, t}",
      },
      {
        label: "Inflation Scale Factor Growth",
        tex: "\\frac{a_{\\text{end}}}{a_{\\text{start}}} \\gtrsim e^{60} \\approx 10^{26}",
      },
      {
        label: "Flatness Condition (Critical Density)",
        tex: "\\Omega = \\frac{\\rho}{\\rho_c} = \\frac{8\\pi G\\rho}{3H^2} \\approx 1",
      },
    ],
  },
  {
    tag: "Expanding Universe",
    title: "Every galaxy is moving away from every other — and the further away, the faster.",
    summary:
      "In 1929, Edwin Hubble observed that distant galaxies were receding from us, and that their recession speed was proportional to their distance. This is Hubble's Law — the observational cornerstone of the Big Bang model. The proportionality constant H₀, known as the Hubble constant, is currently measured at approximately 67–73 km/s per megaparsec, though a persistent discrepancy between different measurement methods, the Hubble tension, remains one of the most active debates in cosmology. It's important to understand that galaxies are not flying through space — rather, the space between them is stretching, carrying them apart. Light traveling across this expanding space is redshifted, its wavelength stretched by the same factor as the universe itself.",
    image: "https://cdn.mos.cms.futurecdn.net/YxRYisJDPmj5yTaof6wPda.jpg",
    formulas: [
      {
        label: "Hubble's Law",
        tex: "v = H_0 \\cdot d",
      },
      {
        label: "Cosmological Redshift",
        tex: "1 + z = \\frac{a(t_0)}{a(t_e)} = \\frac{\\lambda_{\\text{obs}}}{\\lambda_{\\text{emit}}}",
      },
      {
        label: "Friedmann Equation — Universe Expansion Rate",
        tex: "H^2 = \\left(\\frac{\\dot{a}}{a}\\right)^2 = \\frac{8\\pi G}{3}\\rho - \\frac{kc^2}{a^2} + \\frac{\\Lambda c^2}{3}",
      },
    ],
  },
  {
    tag: "Evidence",
    title: "Three pillars of evidence that make the Big Bang one of science's most confirmed theories.",
    summary:
      "The Big Bang theory is supported by multiple independent lines of evidence. First is the cosmic microwave background (CMB) — faint thermal radiation filling all of space, first detected accidentally by Penzias and Wilson in 1965. The CMB is the afterglow of the universe when it first became transparent, around 380,000 years after the Big Bang, when the temperature dropped enough for electrons and protons to combine into neutral hydrogen. The CMB's near-perfect blackbody spectrum at 2.725 K and its subtle temperature fluctuations map the seeds of all large-scale structure. Second is Big Bang nucleosynthesis — the predicted abundances of hydrogen (~75%), helium (~25%), and trace amounts of deuterium and lithium match observed ratios across the universe to high precision. Third is the large-scale structure of the cosmos: the distribution of galaxies, galaxy clusters, and cosmic voids exactly matches simulations seeded by inflation-era quantum fluctuations.",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/cf/The_History_of_the_Universe.jpg?utm_source=en.wikiquote.org&utm_campaign=index&utm_content=original",
    formulas: [
      {
        label: "CMB Blackbody Temperature Today",
        tex: "T_{\\text{CMB}} = 2.725\\,\\text{K}",
      },
      {
        label: "Planck's Blackbody Radiation Law",
        tex: "B_\\nu(T) = \\frac{2h\\nu^3}{c^2}\\cdot\\frac{1}{e^{h\\nu / k_B T} - 1}",
      },
      {
        label: "Primordial Helium Mass Fraction (BBN Prediction)",
        tex: "Y_P \\approx 0.247 \\quad (\\approx 25\\%\\text{ helium by mass})",
      },
    ],
  },
];

const keyFormulas = [
  {
    label: "Friedmann Acceleration Equation",
    tex: "\\frac{\\ddot{a}}{a} = -\\frac{4\\pi G}{3}\\left(\\rho + \\frac{3p}{c^2}\\right) + \\frac{\\Lambda c^2}{3}",
  },
  {
    label: "Fluid / Continuity Equation",
    tex: "\\dot{\\rho} + 3H\\left(\\rho + \\frac{p}{c^2}\\right) = 0",
  },
  {
    label: "Equation of State",
    tex: "p = w\\rho c^2 \\quad (w = 0\\;\\text{matter},\\; w = \\tfrac{1}{3}\\;\\text{radiation},\\; w = -1\\;\\text{dark energy})",
  },
  {
    label: "Lookback Time",
    tex: "t_L = \\int_z^{\\infty} \\frac{dz'}{(1+z')H(z')}",
  },
  {
    label: "Comoving Distance",
    tex: "d_C = \\frac{c}{H_0}\\int_0^z \\frac{dz'}{E(z')}",
  },
  {
    label: "Hubble Parameter (ΛCDM)",
    tex: "H(z) = H_0\\sqrt{\\Omega_m(1+z)^3 + \\Omega_r(1+z)^4 + \\Omega_\\Lambda}",
  },
];

const physicsTopics = [
  {
    title: "General Relativity & Spacetime Curvature",
    tex: "G_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = \\frac{8\\pi G}{c^4}T_{\\mu\\nu}",
    text: "Einstein's field equations relate the geometry of spacetime — encoded in the Einstein tensor G_μν — to the energy and matter content described by the stress-energy tensor T_μν. The cosmological constant Λ was originally added by Einstein to allow a static universe; after Hubble's discovery of expansion it became the mathematical representation of dark energy.",
  },
  {
    title: "Quantum Fluctuations & Structure Seeds",
    tex: "\\Delta x \\cdot \\Delta p \\geq \\frac{\\hbar}{2}",
    text: "During inflation, quantum fluctuations in the inflaton field were stretched to cosmic scales. Heisenberg's uncertainty principle guaranteed that perfectly smooth initial conditions were impossible — these tiny density perturbations became the seeds for all galaxies, filaments, and voids we observe today.",
  },
  {
    title: "Thermal History & Cooling",
    tex: "T \\propto \\frac{1}{a(t)}",
    text: "As the universe expanded, it cooled. Temperature scales inversely with the cosmic scale factor. This single relationship traces the entire thermal history: from quark-gluon plasma in the first microsecond, through nucleosynthesis at 3 minutes, to recombination at 380,000 years, to the formation of the first stars at ~200 million years.",
  },
  {
    title: "Dark Energy Dominance",
    tex: "\\rho_\\Lambda = \\frac{\\Lambda c^2}{8\\pi G} \\approx 6.9 \\times 10^{-27}\\,\\text{kg/m}^3",
    text: "Dark energy makes up ~68% of the total energy budget of the universe. Its extraordinary property — negative pressure — means it acts against gravity on large scales. The universe transitioned from matter-dominated deceleration to dark-energy-dominated acceleration roughly 5 billion years ago.",
  },
  {
    title: "Baryon Asymmetry",
    tex: "\\eta = \\frac{n_b - n_{\\bar{b}}}{n_\\gamma} \\approx 6 \\times 10^{-10}",
    text: "For every billion antiparticles produced at the Big Bang, there were approximately one billion and one particles. This tiny asymmetry — the baryon-to-photon ratio η — is why matter exists today at all. The physical mechanism behind this asymmetry, called baryogenesis, remains one of the deepest unsolved problems in physics.",
  },
  {
    title: "Cosmic Scale Factor",
    tex: "a(t) \\propto \\begin{cases} t^{1/2} & \\text{radiation era} \\\\ t^{2/3} & \\text{matter era} \\\\ e^{Ht} & \\text{dark energy era} \\end{cases}",
    text: "The scale factor a(t) describes how all distances in the universe grow over time. Its behavior changes across three eras: in the radiation-dominated early universe it grew as t^(1/2); as matter dominated it shifted to t^(2/3); today, dark energy drives exponential expansion.",
  },
];

const timeline = [
  { time: "t = 0", label: "Singularity", desc: "All matter, energy, space, and time emerge. Infinite density, infinite temperature.", color: "#c8a96e" },
  { time: "10⁻⁴³ s", label: "Planck Epoch", desc: "Gravity separates. Quantum gravity dominated. All four forces were unified.", color: "#b8956a" },
  { time: "10⁻³⁶ s", label: "Inflation Begins", desc: "Exponential expansion begins. Universe doubles in size every 10⁻³⁷ seconds.", color: "#a07840" },
  { time: "10⁻³² s", label: "Inflation Ends", desc: "Reheating occurs. Inflaton field decays into particles. Quark-gluon plasma forms.", color: "#8d6e35" },
  { time: "10⁻⁶ s", label: "Quark Epoch Ends", desc: "Quarks bind into protons and neutrons (hadronization). Universe is a dense plasma.", color: "#7a5c28" },
  { time: "3 min", label: "Big Bang Nucleosynthesis", desc: "Protons and neutrons fuse: 75% hydrogen and 25% helium nuclei form.", color: "#6b5520" },
  { time: "380,000 yr", label: "Recombination", desc: "Universe cools to ~3000 K. Electrons join nuclei. Universe becomes transparent. CMB emitted.", color: "#5a4418" },
  { time: "200 M yr", label: "Cosmic Dawn", desc: "First stars ignite. Reionization begins. The universe lights up for the first time.", color: "#4a3612" },
  { time: "9.2 B yr", label: "Solar System Forms", desc: "Our Sun and planets coalesce from a collapsing molecular cloud.", color: "#3a2a0e" },
  { time: "13.8 B yr", label: "Today", desc: "Accelerating expansion. 68% dark energy, 27% dark matter, 5% ordinary matter.", color: "#2a1e08" },
];

// ─── Component ─────────────────────────────────────────────────────────────
export default function BigBangTheory() {
  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#080b14" }}>

      {/* ── HERO ── */}
      <section
        style={{
          position: "relative",
          minHeight: "92vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          overflow: "hidden",
          background: "#020408",
        }}
      >
        {/* Background image */}
        <img
          src={heroImage}
          alt="Big Bang"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            opacity: 0.45,
          }}
        />
        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, #020408 30%, rgba(2,4,8,0.5) 65%, rgba(2,4,8,0.15) 100%)",
          }}
        />

        {/* Hero text */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            padding: "clamp(2rem,6vw,5rem) clamp(1.25rem,6vw,5rem)",
            maxWidth: "900px",
          }}
        >
          <p
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.38em",
              textTransform: "uppercase",
              color: "#c8a96e",
              marginBottom: "1.25rem",
            }}
          >
            Theories — Cosmology
          </p>
          <h1
            style={{
              fontSize: "clamp(2.4rem,6vw,5rem)",
              fontWeight: 400,
              color: "#f0ece4",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              marginBottom: "1.5rem",
            }}
          >
            The Big Bang Theory
          </h1>
          <p
            style={{
              fontSize: "clamp(1rem,1.8vw,1.3rem)",
              color: "rgba(240,236,228,0.65)",
              lineHeight: 1.75,
              maxWidth: "680px",
              marginBottom: "2.5rem",
            }}
          >
            13.8 billion years ago, the universe was born from a singularity of infinite
            density and temperature. This is the story of how nothing became everything —
            told through the equations that describe it.
          </p>

          {/* Stats row */}
          <div
            style={{
              display: "flex",
              gap: "clamp(1.5rem,4vw,3.5rem)",
              flexWrap: "wrap",
              borderTop: "1px solid rgba(200,169,110,0.22)",
              paddingTop: "1.8rem",
            }}
          >
            {[
              ["13.8 Gyr", "Age of Universe"],
              ["2.725 K", "CMB Temperature Today"],
              ["~10³²  K", "Temperature at t = 0"],
              ["67.4", "Hubble Constant (km/s/Mpc)"],
            ].map(([num, label]) => (
              <div key={label}>
                <p style={{ fontSize: "1.6rem", color: "#c8a96e", lineHeight: 1, marginBottom: "0.4rem", fontFamily: "'Georgia', serif" }}>
                  {num}
                </p>
                <p style={{ fontSize: "0.62rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(240,236,228,0.45)" }}>
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTRO TEXT ── */}
      <section
        style={{
          background: "#ffffff",
          padding: "5rem clamp(1.25rem,6vw,5rem)",
        }}
      >
        <div style={{ maxWidth: "820px" }}>
          <p
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#8d6e35",
              marginBottom: "1rem",
            }}
          >
            Overview
          </p>
          <h2
            style={{
              fontSize: "clamp(1.5rem,2.8vw,2.2rem)",
              fontWeight: 400,
              color: "#111",
              lineHeight: 1.3,
              marginBottom: "1.5rem",
              letterSpacing: "-0.01em",
            }}
          >
            The universe began not with a sound, but with the birth of space and time from
            a state of infinite curvature.
          </h2>
          <p style={{ fontSize: "1rem", lineHeight: 1.9, color: "rgba(0,0,0,0.65)" }}>
            The Big Bang Theory is the prevailing cosmological model describing the early
            development of the universe. Unlike popular depictions, the Big Bang was not
            an explosion <em>in</em> space — it was an explosion <em>of</em> space. The
            theory emerged from Einstein's general relativity equations, which predicted that
            the universe must be either expanding or contracting — a static universe was
            geometrically unstable. When Edwin Hubble confirmed galaxies were receding in
            1929, the prediction became fact. Today, three independent lines of evidence —
            the cosmic microwave background, Big Bang nucleosynthesis, and large-scale
            structure — confirm the theory to extraordinary precision. The equations governing
            all of this come from the Friedmann equations, derived from general relativity,
            which describe how the scale factor{" "}
            <InlineFormula tex="a(t)" color="#6b4f1a" /> — the measure of the universe's
            size — evolves over time.
          </p>
        </div>
      </section>

      {/* ── THEORY SECTIONS (alternating layout, matches Math.jsx) ── */}
      <section style={{ background: "#ffffff", padding: "0 clamp(1.25rem,6vw,5rem) 5rem" }}>
        <div style={{ maxWidth: "1200px", display: "flex", flexDirection: "column" }}>
          {theorySections.map((section, i) => (
            <article
              key={section.tag}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 420px), 1fr))",
                gap: "clamp(1.5rem,4vw,3rem)",
                alignItems: "center",
                padding: "3.5rem 0",
                borderTop: "1px solid rgba(0,0,0,0.1)",
                borderBottom: i === theorySections.length - 1 ? "1px solid rgba(0,0,0,0.1)" : "none",
              }}
            >
              {/* Image on left for odd indices */}
              {i % 2 !== 0 && (
                <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                  <img
                    src={section.image}
                    alt={section.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
              )}

              {/* Text content */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <p style={{ fontSize: "0.62rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#8d6e35" }}>
                  {section.tag}
                </p>
                <h3
                  style={{
                    fontSize: "clamp(1.25rem,2.5vw,1.9rem)",
                    fontWeight: 400,
                    color: "#111",
                    lineHeight: 1.25,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {section.title}
                </h3>
                <p style={{ fontSize: "0.95rem", lineHeight: 1.85, color: "rgba(0,0,0,0.62)", fontFamily: "'Georgia', serif" }}>
                  {section.summary}
                </p>

                {/* Formulas */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginTop: "0.25rem" }}>
                  {section.formulas.map((f) => (
                    <div
                      key={f.label}
                      style={{
                        padding: "1rem 1.25rem",
                        background: "rgba(0,0,0,0.03)",
                        borderLeft: "2px solid rgba(141,110,53,0.75)",
                      }}
                    >
                      <p style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "0.6rem" }}>
                        {f.label}
                      </p>
                      <BlockFormula tex={f.tex} color="#1a1208" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Image on right for even indices */}
              {i % 2 === 0 && (
                <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                  <img
                    src={section.image}
                    alt={section.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section
        style={{
          background: "#0e1220",
          padding: "5rem clamp(1.25rem,6vw,5rem)",
          borderTop: "1px solid rgba(200,169,110,0.12)",
        }}
      >
        <div style={{ maxWidth: "1000px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "0.75rem" }}>
            Cosmic Timeline
          </p>
          <h2
            style={{
              fontSize: "clamp(1.4rem,2.5vw,2rem)",
              fontWeight: 400,
              color: "#f0ece4",
              lineHeight: 1.25,
              marginBottom: "0.75rem",
              maxWidth: "640px",
            }}
          >
            From singularity to today — 13.8 billion years in ten steps.
          </h2>
          <p style={{ fontSize: "0.9rem", color: "rgba(240,236,228,0.45)", marginBottom: "2.5rem", lineHeight: 1.7 }}>
            The universe's history spans 45 orders of magnitude in time, from the Planck epoch to the present day.
          </p>

          {/* Timeline image */}
          <div style={{ borderRadius: "4px", overflow: "hidden", marginBottom: "3rem", border: "1px solid rgba(200,169,110,0.15)" }}>
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/c/cf/The_History_of_the_Universe.jpg"
              alt="History of the Universe timeline"
              style={{ width: "100%", display: "block", objectFit: "cover" }}
            />
            <p style={{ fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(200,169,110,0.4)", padding: "0.6rem 1rem", background: "rgba(0,0,0,0.4)" }}>
              History of the Universe — NASA / Wikimedia Commons
            </p>
          </div>

          {/* Timeline steps */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0, borderLeft: "1px solid rgba(200,169,110,0.2)", marginLeft: "0.75rem" }}>
            {timeline.map((item, i) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  gap: "1.5rem",
                  padding: "1.5rem 0 1.5rem 2rem",
                  borderBottom: i < timeline.length - 1 ? "1px solid rgba(200,169,110,0.07)" : "none",
                  position: "relative",
                }}
              >
                {/* Dot */}
                <div
                  style={{
                    position: "absolute",
                    left: "-5px",
                    top: "1.9rem",
                    width: "9px",
                    height: "9px",
                    borderRadius: "50%",
                    background: "#c8a96e",
                    opacity: 1 - i * 0.07,
                    flexShrink: 0,
                  }}
                />
                <div style={{ minWidth: "90px", flexShrink: 0 }}>
                  <p style={{ fontSize: "0.68rem", letterSpacing: "0.15em", color: "#c8a96e", fontFamily: "'Courier New', monospace" }}>
                    {item.time}
                  </p>
                </div>
                <div>
                  <p style={{ fontSize: "1rem", color: "#f0ece4", fontWeight: 400, marginBottom: "0.35rem" }}>
                    {item.label}
                  </p>
                  <p style={{ fontSize: "0.86rem", color: "rgba(240,236,228,0.5)", lineHeight: 1.65 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REFERENCE FORMULA GRID ── */}
      <section
        style={{
          background: "#0e1220",
          padding: "4rem clamp(1.25rem,6vw,5rem)",
          borderTop: "1px solid rgba(200,169,110,0.12)",
          borderBottom: "1px solid rgba(200,169,110,0.12)",
        }}
      >
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "0.75rem" }}>
            Reference Formulas
          </p>
          <h2
            style={{
              fontSize: "clamp(1.4rem,2.5vw,2rem)",
              fontWeight: 400,
              color: "#f0ece4",
              lineHeight: 1.25,
              marginBottom: "2.5rem",
              maxWidth: "640px",
            }}
          >
            The core equations of cosmology — from expansion rate to the geometry of spacetime.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
              gap: "1px",
              border: "1px solid rgba(200,169,110,0.1)",
            }}
          >
            {keyFormulas.map((f) => (
              <div
                key={f.label}
                style={{
                  padding: "1.75rem 1.5rem",
                  background: "rgba(255,255,255,0.02)",
                  borderRight: "1px solid rgba(200,169,110,0.08)",
                  borderBottom: "1px solid rgba(200,169,110,0.08)",
                }}
              >
                <p style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(200,169,110,0.65)", marginBottom: "0.85rem" }}>
                  {f.label}
                </p>
                <BlockFormula tex={f.tex} color="#f0ece4" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHYSICS TOPICS ── */}
      <section style={{ background: "#080b14", padding: "5rem clamp(1.25rem,6vw,5rem)" }}>
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "1rem" }}>
            Physics Involved
          </p>
          <h2
            style={{
              fontSize: "clamp(1.6rem,3vw,2.6rem)",
              fontWeight: 400,
              color: "#f0ece4",
              lineHeight: 1.25,
              marginBottom: "3rem",
              maxWidth: "640px",
            }}
          >
            The physical laws and open questions that the Big Bang both answers and raises.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
              gap: "1px",
              border: "1px solid rgba(200,169,110,0.12)",
            }}
          >
            {physicsTopics.map((topic) => (
              <div
                key={topic.title}
                style={{
                  padding: "2rem 1.75rem",
                  background: "rgba(255,255,255,0.02)",
                  borderRight: "1px solid rgba(200,169,110,0.1)",
                  borderBottom: "1px solid rgba(200,169,110,0.1)",
                }}
              >
                <h3 style={{ fontSize: "1.1rem", fontWeight: 400, color: "#f0ece4", marginBottom: "0.75rem", lineHeight: 1.3 }}>
                  {topic.title}
                </h3>
                <div
                  style={{
                    padding: "0.75rem 1rem",
                    background: "rgba(200,169,110,0.06)",
                    borderLeft: "2px solid rgba(200,169,110,0.5)",
                    marginBottom: "1rem",
                    overflowX: "auto",
                  }}
                >
                  <BlockFormula tex={topic.tex} color="#c8a96e" />
                </div>
                <p style={{ fontSize: "0.86rem", lineHeight: 1.8, color: "rgba(240,236,228,0.54)" }}>
                  {topic.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT WE STILL DON'T KNOW ── */}
      <section style={{ background: "#f5f0e8", padding: "5rem clamp(1.25rem,6vw,5rem)" }}>
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "1rem" }}>
            Open Questions
          </p>
          <h2
            style={{
              fontSize: "clamp(1.6rem,3vw,2.6rem)",
              fontWeight: 400,
              color: "#1a1208",
              marginBottom: "3rem",
              lineHeight: 1.2,
              maxWidth: "680px",
            }}
          >
            The Big Bang answers many questions — and opens far deeper ones.
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: "1.5rem" }}>
            {[
              {
                q: "What came before the Big Bang?",
                ans: "General relativity breaks down at the singularity. A complete theory of quantum gravity — which doesn't yet exist — is needed to describe t < 10⁻⁴³ seconds. Some models suggest a pre-existing quantum vacuum; others propose cyclic universes.",
              },
              {
                q: "What is dark matter?",
                ans: "Dark matter makes up ~27% of the universe's energy content but has never been directly detected. It cannot be baryonic matter (ordinary atoms). Leading candidates include WIMPs, axions, and sterile neutrinos. Its existence is inferred entirely from gravitational effects.",
              },
              {
                q: "Why is there more matter than antimatter?",
                ans: "The Sakharov conditions require CP violation, departure from thermal equilibrium, and baryon-number violation to produce the observed asymmetry η ≈ 6 × 10⁻¹⁰. The Standard Model accounts for only a tiny fraction of the required CP violation.",
              },
              {
                q: "What is the nature of dark energy?",
                ans: "Dark energy drives accelerating expansion and constitutes ~68% of the universe. The simplest model — a cosmological constant Λ — matches observations, but the theoretical prediction of vacuum energy density is wrong by 120 orders of magnitude, the largest discrepancy in all of physics.",
              },
              {
                q: "Is the universe infinite?",
                ans: "The observable universe extends ~46 billion light-years in all directions, but the full universe may be infinite or have a finite topology we cannot detect. Measurements of CMB flatness constrain the curvature parameter |Ω - 1| < 0.005, consistent with infinite extent.",
              },
              {
                q: "What is the Hubble tension?",
                ans: "The Hubble constant measured from the early universe (CMB, ~67.4 km/s/Mpc) and from the late universe (Type Ia supernovae, ~73.0 km/s/Mpc) disagree at 4–5σ. This tension may point to new physics beyond ΛCDM or systematic measurement errors not yet identified.",
              },
            ].map((item) => (
              <div
                key={item.q}
                style={{
                  padding: "2rem 1.75rem",
                  background: "#ffffff",
                  border: "1px solid rgba(26,18,8,0.08)",
                }}
              >
                <h3 style={{ fontSize: "1.05rem", fontWeight: 400, color: "#1a1208", marginBottom: "0.9rem", lineHeight: 1.4 }}>
                  {item.q}
                </h3>
                <p style={{ fontSize: "0.88rem", lineHeight: 1.85, color: "rgba(26,18,8,0.62)" }}>
                  {item.ans}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER CTA ── */}
      <section
        style={{
          background: "#020408",
          padding: "5rem clamp(1.25rem,6vw,5rem)",
          borderTop: "1px solid rgba(200,169,110,0.12)",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
          maxWidth: "100%",
        }}
      >
        <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#c8a96e" }}>
          Theories — Continue Reading
        </p>
        <h2 style={{ fontSize: "clamp(1.5rem,3vw,2.4rem)", fontWeight: 400, color: "#f0ece4", lineHeight: 1.2, maxWidth: "600px" }}>
          Explore more theories that define our understanding of the cosmos.
        </h2>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <a
            href="/theories/dark-matter-dark-energy"
            style={{
              padding: "0.85rem 2rem",
              background: "#c8a96e",
              color: "#020408",
              border: "none",
              borderRadius: "2px",
              fontSize: "0.68rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              cursor: "pointer",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            Dark Matter & Dark Energy →
          </a>
          <a
            href="/theories/general-relativity"
            style={{
              padding: "0.85rem 2rem",
              background: "transparent",
              color: "#f0ece4",
              border: "1px solid rgba(240,236,228,0.25)",
              borderRadius: "2px",
              fontSize: "0.68rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              cursor: "pointer",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            General Relativity →
          </a>
        </div>
      </section>

    </div>
  );
}