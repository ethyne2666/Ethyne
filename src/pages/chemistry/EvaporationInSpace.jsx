import katex from "katex";
import "katex/dist/katex.min.css";

// ─── KaTeX helper ──────────────────────────────────────────────────────────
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

// ─── Images ───────────────────────────────────────────────────────────────
const heroImage =
  "https://assets.science.nasa.gov/dynamicimage/assets/science/cds/kids/nasa-kids-science/earth/what-is-the-water-cycle/water-cycle.jpg?w=900&h=600&fit=clip&crop=faces%2Cfocalpoint";

const waterDropImage =
  "https://blogs-images.forbes.com/startswithabang/files/2016/12/Andre_Kuipers_water_droplet-1200x797.jpg";

const moonWaterImage =
  "https://akm-img-a-in.tosshub.com/indiatoday/images/bodyeditor/201907/watermoonisronasa-x1041.jpg?asDeQSua8YyScl685XCiVhPqJqg8rndG?size=750:*";

// ─── Main Topic Stories ───────────────────────────────────────────────────
const evaporationStories = [
  {
    tag: "Sublimation in Space",
    title:
      "In space, liquids skip the liquid phase entirely — solid ice turns straight to gas.",
    summary:
      "On Earth, evaporation is the transition from liquid to gas driven by heat and atmospheric pressure. But in the near-perfect vacuum of space, atmospheric pressure is effectively zero — and the phase diagram of water forbids liquid from existing below a pressure of 611.73 Pa (the triple point). This means any ice exposed to sunlight in space doesn't melt. It sublimates: it transitions directly from solid to vapour without passing through a liquid state. This is exactly what happens to comets: as they approach the Sun, their icy nuclei sublimate, releasing gas and dust that form the iconic tail. The Rosetta mission confirmed this behaviour at Comet 67P/Churyumov–Gerasimenko, observing sublimation rates of hundreds of kilograms per second at perihelion.",
    image: heroImage,
    formulas: [
      {
        label: "Clausius-Clapeyron (phase boundary slope)",
        tex: "\\frac{dP}{dT} = \\frac{L\\,P}{R\\,T^2}",
      },
      {
        label: "Triple point of water",
        tex: "T_{\\text{triple}} = 273.16\\;\\text{K},\\quad P_{\\text{triple}} = 611.73\\;\\text{Pa}",
      },
      {
        label: "Sublimation rate (Hertz-Knudsen)",
        tex: "J = \\alpha\\,P_{\\text{eq}}\\,\\sqrt{\\frac{m}{2\\pi k_B T}}",
      },
    ],
  },
  {
    tag: "Flash Vaporisation",
    title:
      "Pour water in open space — it flash-boils, freezes, and disperses simultaneously.",
    summary:
      "Astronaut Andre Kuipers famously filmed a water droplet floating in microgravity aboard the ISS (still within Earth's residual atmosphere envelope at ~400 km). In truly open space — exposed to vacuum — liquid water behaves radically differently. The lack of confining pressure causes immediate and violent flash vaporisation: the outermost molecules boil away, carrying thermal energy with them, causing the remaining liquid to cool rapidly. Simultaneously, some fraction may freeze as latent heat is lost. Within milliseconds the droplet would be a mix of rapidly expanding vapour and tiny ice crystals dispersing in all directions. This is also why astronauts cannot survive unprotected in vacuum — body fluids near the skin surface would begin to vaporize.",
    image: waterDropImage,
    formulas: [
      {
        label: "Flash vaporisation onset condition",
        tex: "P_{\\text{ambient}} < P_{\\text{vapour}}(T)",
      },
      {
        label: "Latent heat of vaporisation (water)",
        tex: "L_v = 2.257 \\times 10^6 \\;\\text{J/kg}",
      },
      {
        label: "Cooling from evaporation (energy balance)",
        tex: "\\Delta T = -\\frac{L_v \\cdot \\Delta m}{m \\cdot c_p}",
      },
    ],
  },
  {
    tag: "Outgassing",
    title:
      "Even solid spacecraft materials slowly 'evaporate' in vacuum — a process called outgassing.",
    summary:
      "Outgassing is the slow release of gas from solid or liquid materials when they are placed in vacuum. Every material — adhesives, lubricants, polymer insulation, paints, printed circuit boards — contains trace volatiles: absorbed water vapour, solvents, plasticisers, and monomers. In space vacuum (~10⁻¹² torr in deep space), these molecules escape from the material surface continuously. Outgassing is critical to spacecraft design: the released molecules can condense on optical sensors, solar panels, and thermal radiators — degrading their performance over time. NASA and ESA bake components in vacuum ovens ('vacuum baking') for days before launch to drive off volatiles and minimise in-flight outgassing. The International Space Station requires periodic venting and thermal cycling for the same reason.",
    image: moonWaterImage,
    formulas: [
      {
        label: "Outgassing rate (surface desorption)",
        tex: "\\frac{dN}{dt} = -\\nu_0\\,N\\,e^{-E_a / k_B T}",
      },
      {
        label: "Mean free path in high vacuum",
        tex: "\\lambda = \\frac{k_B T}{\\sqrt{2}\\,\\pi\\,d^2\\,P}",
      },
      {
        label: "Molecular effusion rate (Knudsen)",
        tex: "\\Phi = \\frac{n\\,\\langle v \\rangle}{4} = n\\,\\sqrt{\\frac{k_B T}{2\\pi m}}",
      },
    ],
  },
  {
    tag: "Water on the Moon",
    title:
      "Water ice on the Moon survives for billions of years — because sublimation is frozen out in permanent shadow.",
    summary:
      "The Moon has no atmosphere and is bathed in vacuum — so how can water ice persist on its surface? The answer lies in permanently shadowed regions (PSRs) near the lunar poles: craters whose floors have not seen sunlight in billions of years. Temperatures there can drop to 40 K (−233°C), far below the sublimation temperature of water ice even in vacuum. At such temperatures, sublimation is thermodynamically negligible — the vapour pressure of ice falls below 10⁻²⁰ Pa. ISRO's Chandrayaan-1 and NASA's LCROSS mission confirmed water ice deposits in these cold traps. Estimated reserves run to hundreds of millions of tonnes — a critical resource for future lunar bases and rocket propellant production via electrolysis.",
    image: moonWaterImage,
    formulas: [
      {
        label: "Ice vapour pressure at 40 K",
        tex: "P_{\\text{vap}}(40\\,\\text{K}) \\approx 10^{-20}\\;\\text{Pa} \\;\\approx 0",
      },
      {
        label: "Electrolysis of lunar water",
        tex: "2\\,\\text{H}_2\\text{O} \\xrightarrow{\\text{electricity}} 2\\,\\text{H}_2 + \\text{O}_2",
      },
      {
        label: "Sublimation equilibrium temperature",
        tex: "T_{\\text{sub}} = \\frac{L_s / R}{\\ln(P_0 / P_{\\text{ambient}})}",
      },
    ],
  },
];

// ─── Reference Formulas ───────────────────────────────────────────────────
const referenceFormulas = [
  {
    label: "Ideal gas law",
    tex: "PV = nRT",
  },
  {
    label: "Vapour pressure (Antoine equation)",
    tex: "\\log_{10}P = A - \\frac{B}{C + T}",
  },
  {
    label: "Enthalpy of sublimation",
    tex: "\\Delta H_{\\text{sub}} = \\Delta H_{\\text{fus}} + \\Delta H_{\\text{vap}}",
  },
  {
    label: "Stefan-Boltzmann (surface temperature)",
    tex: "T = \\left(\\frac{L_{\\odot}(1-A)}{16\\pi\\sigma d^2}\\right)^{1/4}",
  },
  {
    label: "Evaporative mass loss rate",
    tex: "\\dot{m} = A\\,J\\,m_{\\text{mol}}",
  },
  {
    label: "Thermal de Broglie wavelength",
    tex: "\\lambda_{\\text{th}} = \\sqrt{\\frac{2\\pi\\hbar^2}{m k_B T}}",
  },
  {
    label: "Boltzmann factor (desorption rate)",
    tex: "k_{\\text{des}} = \\nu_0\\,e^{-E_a/k_BT}",
  },
  {
    label: "Comet water production rate",
    tex: "Q_{\\text{H}_2\\text{O}} \\propto r_{\\text{helio}}^{-n},\\; n \\approx 3\\text{--}4",
  },
];

// ─── Physics Topics ───────────────────────────────────────────────────────
const physicsTopics = [
  {
    title: "Phase Diagrams & Triple Points",
    tex: "P_{\\text{triple}} = 611.73\\;\\text{Pa},\\; T = 273.16\\;\\text{K}",
    text: "Below the triple point pressure, the liquid phase of water cannot exist. Space vacuum is roughly 10¹⁰ times lower than this threshold — so liquid water is thermodynamically impossible in open space.",
  },
  {
    title: "Vapour Pressure",
    tex: "P_{\\text{vap}} = P_0\\,e^{-L/RT}",
    text: "Every substance exerts a vapour pressure at a given temperature. When ambient pressure falls below vapour pressure, the substance vaporises. In space, near-zero ambient pressure means even low-vapour-pressure materials can slowly evaporate.",
  },
  {
    title: "Latent Heat of Sublimation",
    tex: "L_s = L_f + L_v = 2.834 \\times 10^6 \\;\\text{J/kg (ice)}",
    text: "Sublimation requires more energy than either melting or boiling alone — it must break both the lattice bonds and overcome intermolecular attraction. Comets consume enormous solar energy just to sublimate their icy surfaces.",
  },
  {
    title: "Maxwell-Boltzmann Speed Distribution",
    tex: "f(v) = 4\\pi n \\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2}v^2 e^{-mv^2/2k_BT}",
    text: "Even in a cold gas, some molecules always have enough energy to escape. The high-energy tail of this distribution is responsible for slow, continuous evaporation even at temperatures far below the boiling point.",
  },
  {
    title: "Heat Transfer in Vacuum",
    tex: "Q_{\\text{rad}} = \\varepsilon\\,\\sigma\\,A\\,(T^4 - T_{\\text{env}}^4)",
    text: "In vacuum, convection and conduction are absent. All heat exchange is radiative. This means sublimating or outgassing materials lose heat slowly, and temperature gradients can be enormous across a spacecraft's surface.",
  },
  {
    title: "Escape Velocity of a Molecule",
    tex: "v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}",
    text: "On the Moon, escape velocity is 2.38 km/s. Lighter gas molecules (like H₂) can reach this speed at lunar surface temperatures and escape to space. This is why the Moon has no retained atmosphere despite having once had water.",
  },
  {
    title: "Jean's Escape (Atmospheric Loss)",
    tex: "\\Phi_{\\text{Jeans}} \\propto n_c\\,\\sqrt{\\frac{k_BT_c}{2\\pi m}}\\,(1+\\lambda_c)\\,e^{-\\lambda_c}",
    text: "Jean's escape describes how a planet or moon loses its atmosphere over geological time. Lighter molecules and higher exosphere temperatures accelerate loss. Mars lost much of its water this way over billions of years.",
  },
  {
    title: "Radiation Pressure",
    tex: "P_{\\text{rad}} = \\frac{I}{c}\\,(1 + r)",
    text: "Sunlight exerts pressure on gas molecules and dust particles ejected from comets via sublimation. This radiation pressure is what pushes the dust tail of a comet away from the Sun, always pointing anti-sunward regardless of orbital direction.",
  },
];

// ─── Chemistry Notes ──────────────────────────────────────────────────────
const chemistryTopics = [
  {
    title: "Water Phase Transitions",
    tex: "\\text{H}_2\\text{O}_{(s)} \\xrightarrow{\\Delta H_{\\text{sub}}} \\text{H}_2\\text{O}_{(g)}",
    text: "In space vacuum, the solid–gas transition (sublimation) is the only available route for water. No liquid phase exists under pressures below 611 Pa. Comet tails, lunar polar ice, and frost on spacecraft are all governed by this chemistry.",
  },
  {
    title: "Outgassing Molecules",
    tex: "\\text{H}_2\\text{O},\\; \\text{CO}_2,\\; \\text{NH}_3,\\; \\text{CH}_4,\\; \\text{SO}_2",
    text: "These volatile compounds are the primary outgassing species from both cometary nuclei and spacecraft materials. Water dominates in most comets (up to 80% by mass), with CO and CO₂ contributing significantly at larger heliocentric distances.",
  },
  {
    title: "Hydroxyl Radical Formation",
    tex: "\\text{H}_2\\text{O} + h\\nu \\rightarrow \\text{OH}^\\bullet + \\text{H}^\\bullet",
    text: "Sublimated water vapour around comets is photodissociated by UV sunlight, producing hydroxyl radicals (OH). These radicals are detectable by radio telescopes and are used as a proxy to measure a comet's water production rate from Earth.",
  },
  {
    title: "CO₂ Dry Ice Sublimation on Mars",
    tex: "\\text{CO}_{2(s)} \\rightleftharpoons \\text{CO}_{2(g)},\\; T_{\\text{sub}}\\approx 195\\;\\text{K}",
    text: "Mars polar caps are made partly of dry ice (solid CO₂). Each Martian spring, the polar caps sublimate dramatically, raising atmospheric pressure by up to 25%. This is one of the largest seasonal atmospheric changes in the solar system.",
  },
  {
    title: "Nitrogen Geysers on Triton",
    tex: "\\text{N}_{2(s)} \\xrightarrow{\\text{solar IR}} \\text{N}_{2(g)}\\;\\text{(geyser)}",
    text: "Voyager 2 discovered active nitrogen geysers on Neptune's moon Triton in 1989. Solar infrared radiation penetrates the transparent N₂ ice, heats the dark sub-surface material, and drives sublimation that erupts as plumes 8 km high — evaporation in the most extreme conditions in the solar system.",
  },
  {
    title: "Volatile Inventory of Comets",
    tex: "\\text{H}_2\\text{O}~80\\%,\\;\\text{CO}~5\\%,\\;\\text{CO}_2~8\\%,\\;\\text{CH}_4~1\\%",
    text: "Mass spectrometry from Rosetta's ROSINA instrument at 67P revealed this approximate volatile composition. The ratio of D/H (deuterium to hydrogen) in cometary water is twice that of Earth's oceans — suggesting comets were not the primary source of Earth's water.",
  },
];

// ─── Key Facts ────────────────────────────────────────────────────────────
const keyFacts = [
  { number: "611.73", unit: "Pa", label: "Triple point pressure of water — below this, liquid is impossible" },
  { number: "10⁻¹²", unit: "torr", label: "Deep space vacuum — 10 trillion times lower than triple point" },
  { number: "40 K", unit: "−233°C", label: "Temperature in lunar permanently shadowed craters" },
  { number: "~80%", unit: "by mass", label: "Water fraction of typical comet nucleus outgassing" },
  { number: "2.834", unit: "MJ/kg", label: "Latent heat of sublimation of water ice" },
  { number: "8 km", unit: "altitude", label: "Height of nitrogen geysers on Triton (Voyager 2, 1989)" },
];

// ─── Component ────────────────────────────────────────────────────────────
export default function EvaporationInSpace() {
  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#ffffff" }}>

      {/* ── HERO ── */}
      <section
        style={{
          position: "relative",
          minHeight: "520px",
          display: "flex",
          alignItems: "flex-end",
          overflow: "hidden",
          background: "#060a14",
        }}
      >
        <img
          src={heroImage}
          alt="Water cycle on Earth — contrast to space"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 30%",
            opacity: 0.28,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(6,10,20,0.98) 0%, rgba(6,10,20,0.55) 55%, transparent 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            padding: "4rem clamp(1rem,5vw,2.5rem) 3.5rem",
            maxWidth: "900px",
          }}
        >
          <p
            style={{
              fontSize: "0.6rem",
              letterSpacing: "0.38em",
              textTransform: "uppercase",
              color: "rgba(120,170,240,0.8)",
              marginBottom: "1.1rem",
            }}
          >
            Chemistry in Space — Evaporation
          </p>
          <h1
            style={{
              fontSize: "clamp(2rem,5vw,3.6rem)",
              fontWeight: 400,
              color: "#e8eef8",
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              marginBottom: "1.4rem",
              fontFamily: "'Georgia', serif",
            }}
          >
            Does Evaporation Happen in Space?
          </h1>
          <p
            style={{
              fontSize: "clamp(0.95rem,2vw,1.12rem)",
              lineHeight: 1.8,
              color: "rgba(200,215,240,0.72)",
              maxWidth: "640px",
            }}
          >
            Evaporation requires liquid, heat, and an atmosphere — but what
            happens in the near-perfect vacuum of space? Learn about
            sublimation, outgassing, and how liquids instantly vaporize
            beyond Earth.
          </p>
        </div>
      </section>

      {/* ── QUICK NUMBERS ── */}
      <section
        style={{
          background: "#0e1220",
          padding: "3rem clamp(1rem,5vw,2.5rem)",
          borderTop: "1px solid rgba(120,170,240,0.12)",
          borderBottom: "1px solid rgba(120,170,240,0.12)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%,180px),1fr))",
            gap: "2rem",
          }}
        >
          {keyFacts.map((f) => (
            <div key={f.label}>
              <p
                style={{
                  fontSize: "clamp(1.5rem,3vw,2.2rem)",
                  color: "#78aaf0",
                  lineHeight: 1,
                  marginBottom: "0.25rem",
                  fontFamily: "'Georgia', serif",
                }}
              >
                {f.number}
                <span
                  style={{
                    fontSize: "0.7em",
                    color: "rgba(120,170,240,0.6)",
                    marginLeft: "0.3rem",
                  }}
                >
                  {f.unit}
                </span>
              </p>
              <p
                style={{
                  fontSize: "0.68rem",
                  letterSpacing: "0.12em",
                  color: "rgba(200,215,240,0.45)",
                  lineHeight: 1.5,
                }}
              >
                {f.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TOPIC STORIES ── */}
      <section
        style={{
          background: "#ffffff",
          padding: "5rem clamp(1rem,5vw,2.5rem)",
        }}
      >
        <div style={{ maxWidth: "1200px", marginBottom: "3rem" }}>
          <p
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#2a5298",
              marginBottom: "0.75rem",
            }}
          >
            Evaporation Explored
          </p>
          <h2
            style={{
              fontSize: "clamp(1.6rem,3vw,2.4rem)",
              fontWeight: 400,
              color: "#111",
              lineHeight: 1.2,
            }}
          >
            Four phenomena that replace evaporation in the vacuum of space.
          </h2>
        </div>

        <div
          style={{
            maxWidth: "1200px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {evaporationStories.map((story, i) => (
            <article
              key={story.tag}
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fill, minmax(min(100%, 400px), 1fr))",
                gap: "clamp(1.5rem,4vw,3rem)",
                alignItems: "center",
                padding: "3.5rem 0",
                borderTop: "1px solid rgba(0,0,0,0.1)",
                borderBottom:
                  i === evaporationStories.length - 1
                    ? "1px solid rgba(0,0,0,0.1)"
                    : "none",
              }}
            >
              {i % 2 !== 0 && (
                <div
                  style={{
                    borderRadius: "4px",
                    overflow: "hidden",
                    aspectRatio: "16/10",
                  }}
                >
                  <img
                    src={story.image}
                    alt={story.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
              )}
              <div
                style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
              >
                <p
                  style={{
                    fontSize: "0.62rem",
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    color: "#2a5298",
                  }}
                >
                  {story.tag}
                </p>
                <h3
                  style={{
                    fontSize: "clamp(1.3rem,2.5vw,2rem)",
                    fontWeight: 400,
                    color: "#111",
                    lineHeight: 1.25,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {story.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.95rem",
                    lineHeight: 1.85,
                    color: "rgba(0,0,0,0.62)",
                    fontFamily: "'Georgia', serif",
                  }}
                >
                  {story.summary}
                </p>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.6rem",
                    marginTop: "0.25rem",
                  }}
                >
                  {story.formulas.map((f) => (
                    <div
                      key={f.label}
                      style={{
                        padding: "1rem 1.25rem",
                        background: "rgba(0,0,0,0.03)",
                        borderLeft: "2px solid rgba(42,82,152,0.65)",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "0.55rem",
                          letterSpacing: "0.25em",
                          textTransform: "uppercase",
                          color: "#2a5298",
                          marginBottom: "0.6rem",
                        }}
                      >
                        {f.label}
                      </p>
                      <BlockFormula tex={f.tex} color="#1a1a2e" />
                    </div>
                  ))}
                </div>
              </div>
              {i % 2 === 0 && (
                <div
                  style={{
                    borderRadius: "4px",
                    overflow: "hidden",
                    aspectRatio: "16/10",
                  }}
                >
                  <img
                    src={story.image}
                    alt={story.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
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
          background: "#0e1220",
          padding: "4rem clamp(1rem,5vw,2.5rem)",
          borderTop: "1px solid rgba(120,170,240,0.12)",
          borderBottom: "1px solid rgba(120,170,240,0.12)",
        }}
      >
        <div style={{ maxWidth: "1200px" }}>
          <p
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#78aaf0",
              marginBottom: "0.75rem",
            }}
          >
            Reference Formulas
          </p>
          <h2
            style={{
              fontSize: "clamp(1.4rem,2.5vw,2rem)",
              fontWeight: 400,
              color: "#e8eef8",
              lineHeight: 1.25,
              marginBottom: "2.5rem",
              maxWidth: "640px",
            }}
          >
            Essential equations governing phase transitions, vacuum physics,
            and volatile behaviour in space.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(100%, 260px), 1fr))",
              gap: "1px",
              border: "1px solid rgba(120,170,240,0.1)",
            }}
          >
            {referenceFormulas.map((f) => (
              <div
                key={f.label}
                style={{
                  padding: "1.75rem 1.5rem",
                  background: "rgba(255,255,255,0.02)",
                  borderRight: "1px solid rgba(120,170,240,0.08)",
                  borderBottom: "1px solid rgba(120,170,240,0.08)",
                }}
              >
                <p
                  style={{
                    fontSize: "0.55rem",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    color: "rgba(120,170,240,0.6)",
                    marginBottom: "0.85rem",
                  }}
                >
                  {f.label}
                </p>
                <BlockFormula tex={f.tex} color="#e8eef8" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHYSICS TOPICS ── */}
      <section
        style={{
          background: "#080b14",
          padding: "5rem clamp(1rem,5vw,2.5rem)",
        }}
      >
        <div style={{ maxWidth: "1200px" }}>
          <p
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#78aaf0",
              marginBottom: "1rem",
            }}
          >
            Physics Involved
          </p>
          <h2
            style={{
              fontSize: "clamp(1.6rem,3vw,2.6rem)",
              fontWeight: 400,
              color: "#e8eef8",
              lineHeight: 1.25,
              marginBottom: "3rem",
              maxWidth: "640px",
            }}
          >
            The physical laws that govern phase transitions, vacuum pressure,
            and molecular escape in space.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
              gap: "1px",
              border: "1px solid rgba(120,170,240,0.12)",
            }}
          >
            {physicsTopics.map((topic) => (
              <div
                key={topic.title}
                style={{
                  padding: "2rem 1.75rem",
                  background: "rgba(255,255,255,0.02)",
                  borderRight: "1px solid rgba(120,170,240,0.1)",
                  borderBottom: "1px solid rgba(120,170,240,0.1)",
                }}
              >
                <h3
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 400,
                    color: "#e8eef8",
                    marginBottom: "0.75rem",
                    lineHeight: 1.3,
                  }}
                >
                  {topic.title}
                </h3>
                <div
                  style={{
                    padding: "0.75rem 1rem",
                    background: "rgba(120,170,240,0.06)",
                    borderLeft: "2px solid rgba(120,170,240,0.5)",
                    marginBottom: "1rem",
                  }}
                >
                  <BlockFormula tex={topic.tex} color="#78aaf0" />
                </div>
                <p
                  style={{
                    fontSize: "0.86rem",
                    lineHeight: 1.8,
                    color: "rgba(200,215,240,0.54)",
                  }}
                >
                  {topic.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHEMISTRY TOPICS ── */}
      <section
        style={{
          background: "#f5f0e8",
          padding: "5rem clamp(1rem,5vw,2.5rem)",
        }}
      >
        <div style={{ maxWidth: "1200px" }}>
          <p
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#2a5298",
              marginBottom: "1rem",
            }}
          >
            Chemistry Involved
          </p>
          <h2
            style={{
              fontSize: "clamp(1.6rem,3vw,2.6rem)",
              fontWeight: 400,
              color: "#1a1208",
              marginBottom: "3rem",
              lineHeight: 1.2,
              maxWidth: "640px",
            }}
          >
            Chemical reactions and molecular behaviour when volatile compounds
            meet the vacuum of space.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
              gap: "1.5rem",
            }}
          >
            {chemistryTopics.map((topic) => (
              <div
                key={topic.title}
                style={{
                  padding: "2rem 1.75rem",
                  background: "#ffffff",
                  border: "1px solid rgba(26,18,8,0.08)",
                }}
              >
                <h3
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 400,
                    color: "#1a1208",
                    marginBottom: "0.75rem",
                    lineHeight: 1.3,
                  }}
                >
                  {topic.title}
                </h3>
                <div
                  style={{
                    padding: "0.75rem 1rem",
                    background: "rgba(42,82,152,0.05)",
                    borderLeft: "2px solid rgba(42,82,152,0.45)",
                    marginBottom: "1rem",
                  }}
                >
                  <BlockFormula tex={topic.tex} color="#2a5298" />
                </div>
                <p
                  style={{
                    fontSize: "0.88rem",
                    lineHeight: 1.85,
                    color: "rgba(26,18,8,0.65)",
                  }}
                >
                  {topic.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING PANEL ── */}
      <section
        style={{
          background: "#060a14",
          padding: "5rem clamp(1rem,5vw,2.5rem)",
          borderTop: "1px solid rgba(120,170,240,0.1)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,520px),1fr))",
            gap: "3rem",
            alignItems: "end",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "0.6rem",
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                color: "rgba(120,170,240,0.6)",
                marginBottom: "1.2rem",
              }}
            >
              Ethyne — Chemistry in Space
            </p>
            <h2
              style={{
                fontSize: "clamp(1.8rem,4vw,3rem)",
                fontWeight: 400,
                color: "#e8eef8",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                marginBottom: "1.5rem",
              }}
            >
              Evaporation as we know it doesn't exist in space — but something
              stranger and more powerful takes its place.
            </h2>
            <p
              style={{
                fontSize: "0.95rem",
                lineHeight: 1.85,
                color: "rgba(200,215,240,0.55)",
                maxWidth: "520px",
                marginBottom: "2rem",
              }}
            >
              From sublimating comet nuclei to nitrogen geysers on Triton,
              from outgassing spacecraft surfaces to flash-frozen water
              droplets — the vacuum of space doesn't stop phase transitions.
              It transforms them entirely.
            </p>
            <button
              style={{
                padding: "0.85rem 2rem",
                background: "transparent",
                color: "#e8eef8",
                border: "1px solid rgba(120,170,240,0.3)",
                borderRadius: "2px",
                fontSize: "0.72rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              Browse Topics
            </button>
          </div>
          <div
            style={{
              display: "flex",
              gap: "clamp(1.5rem,4vw,3rem)",
              flexWrap: "wrap",
              borderTop: "1px solid rgba(120,170,240,0.15)",
              paddingTop: "1.8rem",
            }}
          >
            {[
              ["4", "Main phenomena"],
              ["8", "Physics laws"],
              ["6", "Chemistry reactions"],
              ["8", "Reference formulas"],
            ].map(([num, label]) => (
              <div key={label}>
                <p
                  style={{
                    fontSize: "1.7rem",
                    color: "#78aaf0",
                    lineHeight: 1,
                    marginBottom: "0.42rem",
                  }}
                >
                  {num}
                </p>
                <p
                  style={{
                    fontSize: "0.68rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "rgba(200,215,240,0.45)",
                  }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}