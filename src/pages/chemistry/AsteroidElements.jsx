import katex from "katex";
import "katex/dist/katex.min.css";

// KaTeX helper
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

// Data
const heroImage =
  "https://imageio.forbes.com/specials-images/imageserve/60c1ca775161e3707042b66b/0x0.jpg?format=jpg&crop=1671,940,x211,y229,safe&height=600&width=1200&fit=bounds";

const asteroidMapImage =
  "https://upload.wikimedia.org/wikipedia/commons/1/11/Inner_solar_system_objects_top_view_for_wiki.png";

const superheavyImage =
  "https://scx2.b-cdn.net/gfx/news/2023/beyond-the-periodic-ta.jpg";

// Asteroid type stories
const asteroidStories = [
  {
    tag: "C-Type Asteroids — Carbonaceous",
    title:
      "The most ancient objects in the solar system — carbon, water-ice, and the seeds of life.",
    summary:
      "C-type asteroids make up roughly 75% of all known asteroids and are the darkest, most primitive bodies in the solar system. They preserve the original chemical inventory of the proto-solar nebula, largely unchanged for 4.5 billion years. Their surfaces are rich in carbon compounds, hydrated silicates (clays formed by liquid water early in solar system history), organic molecules, and magnetite. The Ryugu asteroid, sampled by JAXA's Hayabusa2 mission in 2019, returned 5.4 g of carbonaceous material containing over 20 amino acids — molecules essential to life. The Orgueil meteorite (a C-type fragment) contains polycyclic aromatic hydrocarbons (PAHs) and even traces of glycine.",
    image:
      "https://imageio.forbes.com/specials-images/imageserve/60c1ca775161e3707042b66b/0x0.jpg?format=jpg&crop=1671,940,x211,y229,safe&height=600&width=1200&fit=bounds",
    formulas: [
      {
        label: "Hydrated silicate (serpentine)",
        tex: "\\text{Mg}_3\\text{Si}_2\\text{O}_5(\\text{OH})_4",
      },
      {
        label: "Amino acid (glycine — simplest)",
        tex: "\\text{NH}_2\\text{-CH}_2\\text{-COOH}",
      },
      { label: "Magnetite (iron oxide)", tex: "\\text{Fe}_3\\text{O}_4" },
    ],
    elements: [
      { name: "Carbon (C)", role: "Organic compounds, carbonates" },
      { name: "Oxygen (O)", role: "Silicates, hydrated minerals" },
      { name: "Iron (Fe)", role: "Magnetite, sulfides" },
      { name: "Magnesium (Mg)", role: "Clay minerals, serpentine" },
      { name: "Sulfur (S)", role: "Iron sulfide (pyrrhotite)" },
    ],
  },
  {
    tag: "S-Type Asteroids — Silicaceous",
    title:
      "Rocky, metal-rich, and geologically processed — the origin of most meteorites on Earth.",
    summary:
      "S-type asteroids account for about 17% of known asteroids and dominate the inner asteroid belt. They are composed primarily of iron-magnesium silicates (olivine and pyroxene) mixed with metallic iron-nickel alloys — indicating they formed in a region hot enough to melt and differentiate. The NEAR Shoemaker spacecraft orbited and landed on Eros (an S-type) in 2001, measuring surface concentrations of silicon, magnesium, iron, and sulfur. Ordinary chondrites — the most common meteorite type — are chips from S-type bodies. They contain chondrules: millimetre-scale spherical droplets of silicate that flash-froze from the solar nebula within minutes.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/1/11/Inner_solar_system_objects_top_view_for_wiki.png",
    formulas: [
      {
        label: "Olivine (dominant mineral)",
        tex: "(\\text{Mg,Fe})_2\\text{SiO}_4",
      },
      { label: "Pyroxene", tex: "(\\text{Mg,Fe})\\text{SiO}_3" },
      {
        label: "Metallic iron-nickel alloy",
        tex: "\\text{Fe}_{0.93}\\text{Ni}_{0.07} \\;\\text{(kamacite)}",
      },
    ],
    elements: [
      {
        name: "Silicon (Si)",
        role: "Silicate minerals (olivine, pyroxene)",
      },
      { name: "Magnesium (Mg)", role: "Olivine, enstatite" },
      { name: "Iron (Fe)", role: "Metal phase, sulfides" },
      { name: "Nickel (Ni)", role: "Kamacite, taenite alloy" },
      { name: "Aluminum (Al)", role: "Feldspar, spinel" },
    ],
  },
  {
    tag: "M-Type Asteroids — Metallic",
    title:
      "Pure iron-nickel cores exposed by ancient collisions — and trillion-dollar mining targets.",
    summary:
      "M-type asteroids are thought to be the exposed metallic cores of differentiated protoplanets that were shattered by collisions early in solar system history. They are composed almost entirely of iron-nickel metal with traces of platinum-group elements (PGEs) — platinum, palladium, iridium, osmium, ruthenium, and rhodium. The asteroid 16 Psyche, target of NASA's Psyche mission (launched 2023), is estimated to contain enough iron-nickel to supply Earth's current iron production for millions of years. The concentration of platinum-group metals alone could be worth tens of quadrillions of dollars at Earth market rates. Troilite (FeS) is the dominant sulfide phase found in metallic meteorites.",
    image:
      "https://imageio.forbes.com/specials-images/imageserve/60c1ca775161e3707042b66b/0x0.jpg?format=jpg&crop=1671,940,x211,y229,safe&height=600&width=1200&fit=bounds",
    formulas: [
      {
        label: "Kamacite (low-Ni iron)",
        tex: "\\alpha\\text{-Fe(Ni)} \\;\\text{with}\\; \\text{Ni} < 7.5\\%",
      },
      { label: "Troilite (iron sulfide)", tex: "\\text{FeS}" },
      {
        label: "Platinum-group abundance (approx)",
        tex: "\\text{Pt, Pd, Ir, Os, Ru, Rh} \\;\\sim 10\\text{--}80\\;\\text{ppb (mass)}",
      },
    ],
    elements: [
      { name: "Iron (Fe)", role: "Dominant metal (≥ 85%)" },
      { name: "Nickel (Ni)", role: "Alloy phase (5–20%)" },
      { name: "Platinum (Pt)", role: "Trace PGE — high value" },
      { name: "Iridium (Ir)", role: "KT-boundary marker element" },
      { name: "Cobalt (Co)", role: "Minor metallic phase" },
    ],
  },
  {
    tag: "V-Type & Primitive Achondrites",
    title:
      "Fragments of Vesta — a differentiated mini-planet with a basaltic crust, mantle, and iron core.",
    summary:
      "V-type asteroids are dynamical fragments ejected from the giant asteroid Vesta, the second-largest body in the main belt. Vesta underwent full differentiation — melting, forming an iron core, a mantle of olivine-rich rocks, and a basaltic crust — making it more like a small rocky planet than a primitive asteroid. The Howardite-Eucrite-Diogenite (HED) meteorite group all originate from Vesta. Eucrites are basaltic: plagioclase feldspar + pyroxene, solidified from ancient lava flows on Vesta's surface 4.5 billion years ago. Dawn mission X-ray and gamma-ray spectrometers detected hydrogen (water ice) in permanently shadowed craters near Vesta's poles.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/1/11/Inner_solar_system_objects_top_view_for_wiki.png",
    formulas: [
      {
        label: "Eucrite basalt (plagioclase)",
        tex: "\\text{CaAl}_2\\text{Si}_2\\text{O}_8",
      },
      {
        label: "Diogenite (orthopyroxene)",
        tex: "(\\text{Mg,Fe})\\text{SiO}_3\\;\\text{Mg-rich}",
      },
      {
        label: "Vesta iron core (estimated)",
        tex: "\\text{Fe-Ni core} \\approx 18\\%\\;\\text{of total mass}",
      },
    ],
    elements: [
      { name: "Calcium (Ca)", role: "Feldspar, pyroxene (eucrite)" },
      { name: "Aluminum (Al)", role: "Plagioclase feldspar" },
      { name: "Silicon (Si)", role: "Silicate minerals" },
      { name: "Oxygen (O)", role: "All oxide/silicate phases" },
      { name: "Hydrogen (H)", role: "Water ice in polar craters" },
    ],
  },
];

// Element abundance table
const elementTable = [
  {
    element: "Iron",
    symbol: "Fe",
    Z: 26,
    group: "Metal",
    ctype: "Moderate",
    stype: "High",
    mtype: "Dominant",
    source: "Planetary core formation",
  },
  {
    element: "Nickel",
    symbol: "Ni",
    Z: 28,
    group: "Metal",
    ctype: "Low",
    stype: "Moderate",
    mtype: "High",
    source: "Iron-nickel alloy phase",
  },
  {
    element: "Silicon",
    symbol: "Si",
    Z: 14,
    group: "Metalloid",
    ctype: "Moderate",
    stype: "High",
    mtype: "Trace",
    source: "Silicate minerals",
  },
  {
    element: "Magnesium",
    symbol: "Mg",
    Z: 12,
    group: "Metal",
    ctype: "High",
    stype: "High",
    mtype: "Trace",
    source: "Olivine, serpentine",
  },
  {
    element: "Sulfur",
    symbol: "S",
    Z: 16,
    group: "Non-metal",
    ctype: "High",
    stype: "Moderate",
    mtype: "Moderate",
    source: "Troilite (FeS), sulfates",
  },
  {
    element: "Carbon",
    symbol: "C",
    Z: 6,
    group: "Non-metal",
    ctype: "Very high",
    stype: "Trace",
    mtype: "Trace",
    source: "Organics, carbonates",
  },
  {
    element: "Oxygen",
    symbol: "O",
    Z: 8,
    group: "Non-metal",
    ctype: "High",
    stype: "High",
    mtype: "Trace",
    source: "All oxide/silicate phases",
  },
  {
    element: "Platinum",
    symbol: "Pt",
    Z: 78,
    group: "PGE",
    ctype: "Trace",
    stype: "Trace",
    mtype: "Significant (ppb)",
    source: "Siderophile — core-seeking",
  },
  {
    element: "Iridium",
    symbol: "Ir",
    Z: 77,
    group: "PGE",
    ctype: "Trace",
    stype: "Trace",
    mtype: "Significant (ppb)",
    source: "KT boundary marker",
  },
  {
    element: "Phosphorus",
    symbol: "P",
    Z: 15,
    group: "Non-metal",
    ctype: "Trace",
    stype: "Trace",
    mtype: "Moderate",
    source: "Schreibersite (Fe,Ni)₃P",
  },
  {
    element: "Cobalt",
    symbol: "Co",
    Z: 27,
    group: "Metal",
    ctype: "Low",
    stype: "Low",
    mtype: "Moderate",
    source: "Metal phase minor element",
  },
  {
    element: "Chromium",
    symbol: "Cr",
    Z: 24,
    group: "Metal",
    ctype: "Trace",
    stype: "Moderate",
    mtype: "Moderate",
    source: "Chromite spinel",
  },
];

// Mining value formulas
const miningFormulas = [
  {
    label: "Delta-V to reach asteroid belt (Hohmann)",
    tex: "\\Delta v \\approx 6\\text{--}10\\;\\text{km/s from LEO}",
  },
  {
    label: "Resource mass estimate (spherical body)",
    tex: "M = \\frac{4}{3}\\pi r^3 \\rho_{\\text{bulk}}",
  },
  {
    label: "Psyche iron-nickel mass estimate",
    tex: "M_{\\text{Fe-Ni}} \\approx 1.7 \\times 10^{19}\\;\\text{kg}",
  },
  {
    label: "Schreibersite (P source for life)",
    tex: "(\\text{Fe,Ni})_3\\text{P}",
  },
  {
    label: "KREEP enrichment indicator (Vesta)",
    tex: "\\text{K, Rare Earth Elements, P}",
  },
  {
    label: "Carbonaceous chondrite water content",
    tex: "\\text{H}_2\\text{O} \\approx 3\\text{--}22\\%\\;\\text{by mass (CI)}",
  },
  {
    label: "Platinum-group element ratio (cosmic)",
    tex: "\\frac{[\\text{Ir}]}{[\\text{Fe}]} \\approx 5.4 \\times 10^{-7}",
  },
  {
    label: "Oxygen isotope fractionation (taxonomy)",
    tex: "\\Delta^{17}\\text{O} = \\delta^{17}\\text{O} - 0.52\\,\\delta^{18}\\text{O}",
  },
];

// Notable asteroids directory
const notableAsteroids = [
  {
    name: "1 Ceres",
    type: "Dwarf planet / C-type",
    size: "940 km",
    key: "Water ice mantle, carbonate minerals, possible subsurface ocean",
    mission: "Dawn (NASA, 2015–2018)",
  },
  {
    name: "4 Vesta",
    type: "V-type protoplanet",
    size: "525 km",
    key: "Basaltic crust, iron core, HED meteorite parent body",
    mission: "Dawn (NASA, 2011–2012)",
  },
  {
    name: "16 Psyche",
    type: "M-type (metallic)",
    size: "280 km",
    key: "Iron-nickel core, platinum-group metals, NASA Psyche mission target",
    mission: "Psyche (NASA, launched 2023)",
  },
  {
    name: "162173 Ryugu",
    type: "C-type",
    size: "0.9 km",
    key: "Amino acids, organic molecules, hydrated silicates returned to Earth",
    mission: "Hayabusa2 (JAXA, 2018–2020)",
  },
  {
    name: "101955 Bennu",
    type: "B-type (carbonaceous)",
    size: "0.5 km",
    key: "Hydrated clays, carbon-rich surface, OSIRIS-REx sample return",
    mission: "OSIRIS-REx (NASA, 2018–2023)",
  },
  {
    name: "433 Eros",
    type: "S-type",
    size: "16 km",
    key: "Olivine, pyroxene, metallic iron — first asteroid landed on by spacecraft",
    mission: "NEAR Shoemaker (NASA, 2000–2001)",
  },
  {
    name: "25143 Itokawa",
    type: "S-type rubble pile",
    size: "0.54 km",
    key: "First asteroid sample return: olivine, pyroxene, feldspar confirmed",
    mission: "Hayabusa (JAXA, 2005)",
  },
  {
    name: "3200 Phaethon",
    type: "B-type (active)",
    size: "5.8 km",
    key: "Source of Geminid meteor shower, sodium-driven activity, blue colour",
    mission: "DESTINY+ (JAXA, planned 2025)",
  },
];

// Sub-components
function ElementTag({ name, role }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.2rem",
        padding: "0.65rem 0.9rem",
        background: "rgba(141,110,53,0.06)",
        border: "1px solid rgba(141,110,53,0.14)",
      }}
    >
      <span
        style={{
          fontSize: "0.72rem",
          fontWeight: 600,
          color: "#1a1208",
          letterSpacing: "0.04em",
        }}
      >
        {name}
      </span>
      <span
        style={{
          fontSize: "0.68rem",
          color: "rgba(26,18,8,0.55)",
          lineHeight: 1.4,
        }}
      >
        {role}
      </span>
    </div>
  );
}

function ElementTagDark({ name, role }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.2rem",
        padding: "0.65rem 0.9rem",
        background: "rgba(200,169,110,0.04)",
        border: "1px solid rgba(200,169,110,0.12)",
      }}
    >
      <span
        style={{
          fontSize: "0.72rem",
          fontWeight: 600,
          color: "#c8a96e",
          letterSpacing: "0.04em",
        }}
      >
        {name}
      </span>
      <span
        style={{
          fontSize: "0.68rem",
          color: "rgba(240,236,228,0.45)",
          lineHeight: 1.4,
        }}
      >
        {role}
      </span>
    </div>
  );
}

function AbundanceDot({ level }) {
  const map = {
    Dominant: 5,
    "Very high": 4,
    High: 4,
    "Significant (ppb)": 3,
    Moderate: 3,
    Low: 2,
    Trace: 1,
  };

  const filled = map[level] || 1;

  return (
    <div style={{ display: "flex", gap: "3px", alignItems: "center" }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          style={{
            width: "7px",
            height: "7px",
            borderRadius: "50%",
            background:
              i <= filled ? "#c8a96e" : "rgba(200,169,110,0.15)",
          }}
        />
      ))}
    </div>
  );
}

// Page
export default function AsteroidElements() {
  return (
    <div
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        background: "#080b14",
      }}
    >
      {/* HERO */}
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
          alt="Asteroid in space"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(8,11,20,0.55) 0%, rgba(8,11,20,0.22) 34%, rgba(8,11,20,0.88) 78%, rgba(8,11,20,1) 100%)",
            zIndex: 1,
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: 2,
            padding: "0 clamp(1rem,5vw,2.5rem) 4.5rem",
            maxWidth: "980px",
          }}
        >
          <h1
            style={{
              fontSize: "clamp(2.2rem,5.8vw,5.2rem)",
              fontWeight: 400,
              lineHeight: 1.08,
              color: "#f0ece4",
              letterSpacing: "-0.015em",
              marginBottom: "1.6rem",
              maxWidth: "900px",
            }}
          >
            Asteroids are chemical
            <br />
            <span style={{ fontStyle: "italic", color: "#c8a96e" }}>
              time capsules —
            </span>
            <br />
            4.5 billion years of
            <br />
            undisturbed chemistry.
          </h1>
          <p
            style={{
              fontSize: "1.02rem",
              lineHeight: 1.82,
              color: "rgba(240,236,228,0.74)",
              maxWidth: "580px",
              marginBottom: "2.25rem",
            }}
          >
            From amino acids in carbonaceous chondrites to trillion-dollar
            platinum-group metals in metallic cores — asteroids preserve the raw
            ingredients of planets, oceans, and life itself. Every type tells a
            different chemical story.
          </p>
          <div
            style={{
              display: "flex",
              gap: "clamp(1.5rem,4vw,3rem)",
              flexWrap: "wrap",
              borderTop: "1px solid rgba(200,169,110,0.22)",
              paddingTop: "1.8rem",
            }}
          >
            {[
              ["4", "Asteroid types"],
              ["12", "Key elements"],
              ["8", "Mining formulas"],
              ["8", "Notable asteroids"],
            ].map(([num, label]) => (
              <div key={label}>
                <p
                  style={{
                    fontSize: "1.7rem",
                    color: "#c8a96e",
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
                    color: "rgba(240,236,228,0.5)",
                  }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ASTEROID TYPE STORIES */}
      <section
        style={{ background: "#ffffff", padding: "5rem clamp(1rem,5vw,2.5rem)" }}
      >
        <div style={{ marginBottom: "3rem", maxWidth: "1200px" }}>
          <p
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#8d6e35",
              marginBottom: "0.75rem",
            }}
          >
            Asteroid Classifications
          </p>
          <h2
            style={{
              fontSize: "clamp(1.6rem,3vw,2.4rem)",
              fontWeight: 400,
              color: "#111",
              lineHeight: 1.2,
            }}
          >
            Four major asteroid classes — four completely different chemical
            fingerprints preserved from the dawn of the solar system.
          </h2>
        </div>

        <div
          style={{ maxWidth: "1200px", display: "flex", flexDirection: "column" }}
        >
          {asteroidStories.map((story, i) => (
            <article
              key={story.tag}
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fill, minmax(min(100%, 400px), 1fr))",
                gap: "clamp(1.5rem,4vw,3rem)",
                alignItems: "start",
                padding: "3.5rem 0",
                borderTop: "1px solid rgba(0,0,0,0.1)",
                borderBottom:
                  i === asteroidStories.length - 1
                    ? "1px solid rgba(0,0,0,0.1)"
                    : "none",
              }}
            >
              {i % 2 !== 0 && (
                <div>
                  <div
                    style={{
                      borderRadius: "4px",
                      overflow: "hidden",
                      aspectRatio: "16/10",
                    }}
                  >
                    <img
                      src={story.image}
                      alt={story.tag}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </div>
                  <div style={{ marginTop: "1.25rem" }}>
                    <p
                      style={{
                        fontSize: "0.55rem",
                        letterSpacing: "0.25em",
                        textTransform: "uppercase",
                        color: "#8d6e35",
                        marginBottom: "0.7rem",
                      }}
                    >
                      Key Elements
                    </p>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "0.5rem",
                      }}
                    >
                      {story.elements.map((e) => (
                        <ElementTag
                          key={e.name}
                          name={e.name}
                          role={e.role}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <p
                  style={{
                    fontSize: "0.62rem",
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    color: "#8d6e35",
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
                        borderLeft: "2px solid rgba(141,110,53,0.75)",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "0.55rem",
                          letterSpacing: "0.25em",
                          textTransform: "uppercase",
                          color: "#8d6e35",
                          marginBottom: "0.6rem",
                        }}
                      >
                        {f.label}
                      </p>
                      <BlockFormula tex={f.tex} color="#1a1208" />
                    </div>
                  ))}
                </div>
              </div>

              {i % 2 === 0 && (
                <div>
                  <div
                    style={{
                      borderRadius: "4px",
                      overflow: "hidden",
                      aspectRatio: "16/10",
                    }}
                  >
                    <img
                      src={story.image}
                      alt={story.tag}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </div>
                  <div style={{ marginTop: "1.25rem" }}>
                    <p
                      style={{
                        fontSize: "0.55rem",
                        letterSpacing: "0.25em",
                        textTransform: "uppercase",
                        color: "#8d6e35",
                        marginBottom: "0.7rem",
                      }}
                    >
                      Key Elements
                    </p>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "0.5rem",
                      }}
                    >
                      {story.elements.map((e) => (
                        <ElementTag
                          key={e.name}
                          name={e.name}
                          role={e.role}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* INNER SOLAR SYSTEM MAP + CONTEXT */}
      <section
        style={{
          background: "#0e1220",
          padding: "5rem clamp(1rem,5vw,2.5rem)",
          borderTop: "1px solid rgba(200,169,110,0.12)",
        }}
      >
        <div style={{ maxWidth: "1200px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(100%, 420px), 1fr))",
              gap: "clamp(2rem,5vw,4rem)",
              alignItems: "center",
            }}
          >
            <div>
              <p
                style={{
                  fontSize: "0.62rem",
                  letterSpacing: "0.32em",
                  textTransform: "uppercase",
                  color: "#c8a96e",
                  marginBottom: "1rem",
                }}
              >
                Where They Live
              </p>
              <h2
                style={{
                  fontSize: "clamp(1.5rem,3vw,2.4rem)",
                  fontWeight: 400,
                  color: "#f0ece4",
                  lineHeight: 1.25,
                  marginBottom: "1.5rem",
                }}
              >
                The inner solar system is crowded with chemically distinct
                asteroid populations.
              </h2>
              <p
                style={{
                  fontSize: "0.95rem",
                  lineHeight: 1.85,
                  color: "rgba(240,236,228,0.58)",
                  marginBottom: "1.5rem",
                }}
              >
                The main asteroid belt between Mars and Jupiter contains over a
                million bodies larger than 1 km. C-types dominate the outer belt
                (cooler, less processed), while S-types cluster in the inner
                belt (warmer, more thermally altered). M-types are scattered
                throughout but are rare. Near-Earth asteroids (NEAs) — those
                crossing Earth's orbital neighbourhood — are the most accessible
                mining targets: some require less delta-V to reach than the
                Moon's surface.
              </p>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.85rem",
                }}
              >
                {[
                  {
                    zone: "Inner Belt (2.0–2.5 AU)",
                    type: "S-type dominant",
                    color: "#c8a96e",
                  },
                  {
                    zone: "Middle Belt (2.5–3.0 AU)",
                    type: "Mixed S + C types",
                    color: "#8d6e35",
                  },
                  {
                    zone: "Outer Belt (3.0–3.5 AU)",
                    type: "C-type dominant",
                    color: "rgba(200,169,110,0.55)",
                  },
                  {
                    zone: "Near-Earth (< 1.3 AU)",
                    type: "Mixed, all types",
                    color: "rgba(200,169,110,0.35)",
                  },
                ].map((z) => (
                  <div
                    key={z.zone}
                    style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}
                  >
                    <div
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background: z.color,
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <span style={{ fontSize: "0.8rem", color: "#f0ece4" }}>
                        {z.zone}
                      </span>
                      <span
                        style={{
                          fontSize: "0.75rem",
                          color: "rgba(240,236,228,0.45)",
                          marginLeft: "0.5rem",
                        }}
                      >
                        — {z.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div
              style={{
                borderRadius: "4px",
                overflow: "hidden",
                border: "1px solid rgba(200,169,110,0.15)",
              }}
            >
              <img
                src={asteroidMapImage}
                alt="Inner solar system asteroid map"
                style={{
                  width: "100%",
                  display: "block",
                  objectFit: "contain",
                  background: "#000",
                }}
              />
              <div
                style={{
                  padding: "0.85rem 1.25rem",
                  background: "rgba(8,11,20,0.9)",
                }}
              >
                <p
                  style={{
                    fontSize: "0.6rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "rgba(200,169,110,0.45)",
                  }}
                >
                  Inner solar system object distribution — top view
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ELEMENT ABUNDANCE TABLE */}
      <section
        style={{ background: "#080b14", padding: "5rem clamp(1rem,5vw,2.5rem)" }}
      >
        <div style={{ maxWidth: "1200px" }}>
          <p
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#c8a96e",
              marginBottom: "1rem",
            }}
          >
            Elemental Abundance
          </p>
          <h2
            style={{
              fontSize: "clamp(1.4rem,2.5vw,2rem)",
              fontWeight: 400,
              color: "#f0ece4",
              lineHeight: 1.25,
              marginBottom: "2.5rem",
              maxWidth: "680px",
            }}
          >
            How the key elements distribute across the three main asteroid
            classes — and where they come from chemically.
          </h2>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{ width: "100%", borderCollapse: "collapse", minWidth: "760px" }}
            >
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(200,169,110,0.3)" }}>
                  {[
                    "Element",
                    "Symbol",
                    "Z",
                    "Group",
                    "C-Type",
                    "S-Type",
                    "M-Type",
                    "Chemical Source",
                  ].map((h) => (
                    <th
                      key={h}
                      style={{
                        padding: "0.85rem 0.9rem",
                        textAlign: "left",
                        fontSize: "0.55rem",
                        letterSpacing: "0.22em",
                        textTransform: "uppercase",
                        color: "rgba(200,169,110,0.65)",
                        fontWeight: 400,
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {elementTable.map((row, i) => (
                  <tr
                    key={row.element}
                    style={{
                      borderBottom: "1px solid rgba(200,169,110,0.07)",
                      background:
                        i % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent",
                    }}
                  >
                    <td
                      style={{ padding: "0.9rem", fontSize: "0.85rem", color: "#f0ece4" }}
                    >
                      {row.element}
                    </td>
                    <td
                      style={{
                        padding: "0.9rem",
                        fontSize: "0.88rem",
                        color: "#c8a96e",
                        fontStyle: "italic",
                      }}
                    >
                      {row.symbol}
                    </td>
                    <td
                      style={{
                        padding: "0.9rem",
                        fontSize: "0.8rem",
                        color: "rgba(240,236,228,0.4)",
                      }}
                    >
                      {row.Z}
                    </td>
                    <td style={{ padding: "0.9rem" }}>
                      <span
                        style={{
                          fontSize: "0.62rem",
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: "rgba(200,169,110,0.55)",
                          padding: "0.2rem 0.5rem",
                          border: "1px solid rgba(200,169,110,0.2)",
                        }}
                      >
                        {row.group}
                      </span>
                    </td>
                    <td style={{ padding: "0.9rem" }}>
                      <AbundanceDot level={row.ctype} />
                    </td>
                    <td style={{ padding: "0.9rem" }}>
                      <AbundanceDot level={row.stype} />
                    </td>
                    <td style={{ padding: "0.9rem" }}>
                      <AbundanceDot level={row.mtype} />
                    </td>
                    <td
                      style={{
                        padding: "0.9rem",
                        fontSize: "0.78rem",
                        color: "rgba(240,236,228,0.45)",
                        lineHeight: 1.4,
                      }}
                    >
                      {row.source}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p
            style={{
              fontSize: "0.65rem",
              color: "rgba(200,169,110,0.35)",
              marginTop: "1rem",
              letterSpacing: "0.05em",
            }}
          >
            ● = abundance level (1 low → 5 dominant). PGE = platinum-group
            elements.
          </p>
        </div>
      </section>

      {/* BEYOND THE PERIODIC TABLE */}
      <section
        style={{
          background: "#0e1220",
          padding: "5rem clamp(1rem,5vw,2.5rem)",
          borderTop: "1px solid rgba(200,169,110,0.12)",
          borderBottom: "1px solid rgba(200,169,110,0.12)",
        }}
      >
        <div style={{ maxWidth: "1200px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(100%, 420px), 1fr))",
              gap: "clamp(2rem,5vw,4rem)",
              alignItems: "center",
            }}
          >
            <div
              style={{
                borderRadius: "4px",
                overflow: "hidden",
                border: "1px solid rgba(200,169,110,0.15)",
              }}
            >
              <img
                src={superheavyImage}
                alt="Beyond the periodic table: superheavy elements and ultradense asteroids"
                style={{
                  width: "100%",
                  display: "block",
                  objectFit: "cover",
                  maxHeight: "380px",
                }}
              />
              <div
                style={{
                  padding: "0.85rem 1.25rem",
                  background: "rgba(8,11,20,0.95)",
                }}
              >
                <p
                  style={{
                    fontSize: "0.6rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "rgba(200,169,110,0.45)",
                  }}
                >
                  Beyond the periodic table: Superheavy elements and ultradense
                  asteroids
                </p>
              </div>
            </div>
            <div>
              <p
                style={{
                  fontSize: "0.62rem",
                  letterSpacing: "0.32em",
                  textTransform: "uppercase",
                  color: "#c8a96e",
                  marginBottom: "1rem",
                }}
              >
                Frontier Science
              </p>
              <h2
                style={{
                  fontSize: "clamp(1.5rem,3vw,2.2rem)",
                  fontWeight: 400,
                  color: "#f0ece4",
                  lineHeight: 1.25,
                  marginBottom: "1.5rem",
                }}
              >
                Superheavy elements, neutron-star material, and what ultradense
                asteroids might contain.
              </h2>
              <p
                style={{
                  fontSize: "0.93rem",
                  lineHeight: 1.85,
                  color: "rgba(240,236,228,0.58)",
                  marginBottom: "1.25rem",
                }}
              >
                Theoretical work suggests that some ultradense, metallic
                asteroids could contain elements beyond what is typically found
                in Earth's crust — concentrations of platinum-group elements so
                high they exist nowhere else in accessible form, and possibly
                superheavy nuclides produced in r-process nucleosynthesis during
                ancient neutron star mergers that seeded our solar nebula.
              </p>
              <p
                style={{
                  fontSize: "0.93rem",
                  lineHeight: 1.85,
                  color: "rgba(240,236,228,0.58)",
                  marginBottom: "1.5rem",
                }}
              >
                The r-process (rapid neutron capture) is responsible for
                producing elements heavier than iron — gold, platinum, uranium,
                and beyond — in the extreme environments of neutron star
                collisions. Gravitational wave observations confirmed this in
                2017 (GW170817). The heavy elements in M-type asteroids trace
                directly back to these cosmic events billions of years before
                our Sun formed.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                <div
                  style={{
                    padding: "1rem 1.25rem",
                    background: "rgba(200,169,110,0.04)",
                    borderLeft: "2px solid rgba(200,169,110,0.5)",
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.55rem",
                      letterSpacing: "0.25em",
                      textTransform: "uppercase",
                      color: "rgba(200,169,110,0.65)",
                      marginBottom: "0.6rem",
                    }}
                  >
                    r-process (rapid neutron capture)
                  </p>
                  <BlockFormula
                    tex="^A_Z\\text{X} + n \\longrightarrow \\;^{A+1}_Z\\text{X} \\xrightarrow{\\beta^-} \\;^{A+1}_{Z+1}\\text{Y}"
                    color="#c8a96e"
                  />
                </div>
                <div
                  style={{
                    padding: "1rem 1.25rem",
                    background: "rgba(200,169,110,0.04)",
                    borderLeft: "2px solid rgba(200,169,110,0.5)",
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.55rem",
                      letterSpacing: "0.25em",
                      textTransform: "uppercase",
                      color: "rgba(200,169,110,0.65)",
                      marginBottom: "0.6rem",
                    }}
                  >
                    Gold production (neutron star merger)
                  </p>
                  <BlockFormula
                    tex="^{197}\\text{Au produced via r-process: } Z=79,\\; A=197"
                    color="#c8a96e"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REFERENCE MINING FORMULAS */}
      <section
        style={{ background: "#080b14", padding: "4rem clamp(1rem,5vw,2.5rem)" }}
      >
        <div style={{ maxWidth: "1200px" }}>
          <p
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#c8a96e",
              marginBottom: "0.75rem",
            }}
          >
            Reference Formulas
          </p>
          <h2
            style={{
              fontSize: "clamp(1.4rem,2.5vw,2rem)",
              fontWeight: 400,
              color: "#f0ece4",
              lineHeight: 1.25,
              marginBottom: "2.5rem",
              maxWidth: "680px",
            }}
          >
            Chemical and mission equations — from mineral formulas to asteroid
            mining mass estimates.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(100%, 260px), 1fr))",
              gap: "1px",
              border: "1px solid rgba(200,169,110,0.1)",
            }}
          >
            {miningFormulas.map((f) => (
              <div
                key={f.label}
                style={{
                  padding: "1.75rem 1.5rem",
                  background: "rgba(255,255,255,0.02)",
                  borderRight: "1px solid rgba(200,169,110,0.08)",
                  borderBottom: "1px solid rgba(200,169,110,0.08)",
                }}
              >
                <p
                  style={{
                    fontSize: "0.55rem",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    color: "rgba(200,169,110,0.65)",
                    marginBottom: "0.85rem",
                  }}
                >
                  {f.label}
                </p>
                <BlockFormula tex={f.tex} color="#f0ece4" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOTABLE ASTEROIDS DIRECTORY */}
      <section
        style={{ background: "#f5f0e8", padding: "5rem clamp(1rem,5vw,2.5rem)" }}
      >
        <div style={{ maxWidth: "1200px" }}>
          <p
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#8d6e35",
              marginBottom: "1rem",
            }}
          >
            Notable Asteroids
          </p>
          <h2
            style={{
              fontSize: "clamp(1.4rem,2.5vw,2rem)",
              fontWeight: 400,
              color: "#1a1208",
              lineHeight: 1.25,
              marginBottom: "2.5rem",
              maxWidth: "680px",
            }}
          >
            Eight asteroids that reshaped our understanding of chemistry,
            planetary formation, and the origin of life.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
              gap: "1.5rem",
            }}
          >
            {notableAsteroids.map((a) => (
              <div
                key={a.name}
                style={{
                  padding: "1.8rem 1.6rem",
                  background: "#ffffff",
                  border: "1px solid rgba(26,18,8,0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.65rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: "0.6rem",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.58rem",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#8d6e35",
                    }}
                  >
                    {a.type}
                  </p>
                </div>
                <h3
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 400,
                    color: "#1a1208",
                    lineHeight: 1.3,
                  }}
                >
                  {a.name}
                </h3>
                <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                  <span
                    style={{
                      fontSize: "0.65rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "rgba(26,18,8,0.45)",
                    }}
                  >
                    Diameter:
                  </span>
                  <span style={{ fontSize: "0.78rem", color: "#8d6e35" }}>
                    {a.size}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "0.85rem",
                    lineHeight: 1.75,
                    color: "rgba(26,18,8,0.65)",
                  }}
                >
                  {a.key}
                </p>
                <div
                  style={{
                    marginTop: "auto",
                    paddingTop: "0.75rem",
                    borderTop: "1px solid rgba(26,18,8,0.07)",
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.62rem",
                      letterSpacing: "0.12em",
                      color: "rgba(141,110,53,0.8)",
                    }}
                  >
                    {a.mission}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
