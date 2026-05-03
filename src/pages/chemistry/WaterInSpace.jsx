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
  "https://aerospaceglobalnews.com/wp-content/uploads/2025/11/ISRO-Launch-scaled.jpg";

const waterIceImage =
  "https://cdn.discovermagazine.com/assets/image/50179/shutterstock_1048543355-x.jpg";

const europaImage =
  "https://www.esa.int/var/esa/storage/images/esa_multimedia/images/2018/10/edrs-a_in_geostationary_orbit/17721052-1-eng-GB/EDRS-A_in_geostationary_orbit_pillars.jpg";

const polarImage =
  "https://akm-img-a-in.tosshub.com/businesstoday/images/story/202307/chandrayaan-3_0-sixteen_nine.jpg";

// Water chemistry stories
const waterStories = [
  {
    tag: "Interstellar Water",
    title:
      "Water begins as chemistry on cold dust grains long before planets and oceans exist.",
    summary:
      "In dense interstellar clouds, water forms primarily on the surfaces of microscopic dust grains. Oxygen atoms stick to icy particles, react with hydrogen, and gradually build H2O in conditions only a few degrees above absolute zero. Some of this water remains locked in frozen mantles, while some is released into gas by ultraviolet light, shocks, or nearby young stars. This means water is not just a planetary substance - it is part of the molecular inheritance of star systems from the very beginning.",
    image: heroImage,
    formulas: [
      {
        label: "Hydroxyl formation",
        tex: "\\text{O} + \\text{H} \\rightarrow \\text{OH}",
      },
      {
        label: "Water formation on grains",
        tex: "\\text{OH} + \\text{H} \\rightarrow \\text{H}_2\\text{O}",
      },
      {
        label: "Photodesorption idea",
        tex: "\\text{H}_2\\text{O}_{(ice)} + h\\nu \\rightarrow \\text{H}_2\\text{O}_{(gas)}",
      },
    ],
    points: [
      { name: "Dust grains", role: "Tiny surfaces where hydrogen and oxygen meet" },
      { name: "Cryogenic chemistry", role: "Water can form even near 10 K" },
      { name: "UV radiation", role: "Can release frozen water back into space" },
      { name: "Star formation", role: "Young systems inherit interstellar ice reservoirs" },
    ],
  },
  {
    tag: "Water Ice on the Moon and Mars",
    title:
      "In shadowed craters and polar caps, water survives where sunlight and temperature allow it to remain frozen.",
    summary:
      "The Moon and Mars both preserve water mainly as ice in environments where temperatures stay low enough to suppress rapid sublimation. On the Moon, permanently shadowed polar craters act as cold traps. On Mars, layered polar caps hold water ice mixed with dust and seasonal carbon dioxide frost. These environments matter because they record climate history, provide possible resources for exploration, and show how water behaves under low pressure, weak atmosphere, and fluctuating radiation exposure.",
    image: polarImage,
    formulas: [
      {
        label: "Sublimation transition",
        tex: "\\text{H}_2\\text{O}_{(ice)} \\rightarrow \\text{H}_2\\text{O}_{(gas)}",
      },
      {
        label: "Vapor pressure dependence",
        tex: "\\ln P = -\\frac{\\Delta H_{sub}}{RT} + C",
      },
      {
        label: "Cold trap condition",
        tex: "T \\ll 273\\,\\text{K}",
      },
    ],
    points: [
      { name: "Polar cold traps", role: "Preserve lunar water ice for long timescales" },
      { name: "Martian caps", role: "Store layered records of ice and climate" },
      { name: "Low pressure", role: "Favors sublimation rather than melting" },
      { name: "Resource potential", role: "Water supports future fuel and life-support systems" },
    ],
  },
  {
    tag: "Europa and Ocean Worlds",
    title:
      "Beneath irradiated ice shells, liquid water may persist in dark oceans with active chemistry.",
    summary:
      "Europa is one of the strongest candidates for extraterrestrial habitability because it likely holds a global saltwater ocean beneath an icy crust. Surface ice is bombarded by charged particles from Jupiter's magnetosphere, producing oxidants and reactive compounds. If surface materials cycle downward and ocean material cycles upward, water becomes the transport medium linking radiation chemistry, mineral chemistry, and possibly energy sources usable by life. Similar arguments apply to other ocean worlds such as Enceladus.",
    image: europaImage,
    formulas: [
      {
        label: "Radiolysis of water",
        tex: "\\text{H}_2\\text{O} \\xrightarrow{radiation} \\text{H}^\\bullet + \\text{OH}^\\bullet",
      },
      {
        label: "Hydrogen peroxide formation",
        tex: "2\\text{OH}^\\bullet \\rightarrow \\text{H}_2\\text{O}_2",
      },
      {
        label: "Ice-ocean exchange concept",
        tex: "\\text{surface ice} \\rightleftharpoons \\text{subsurface ocean}",
      },
    ],
    points: [
      { name: "Radiolysis", role: "Turns water ice into reactive oxidants" },
      { name: "Subsurface ocean", role: "Potential stable liquid environment below the crust" },
      { name: "Salt chemistry", role: "May control conductivity and habitability" },
      { name: "Astrobiology", role: "Water plus chemistry plus energy is the core search target" },
    ],
  },
  {
    tag: "Water Under Pressure and Radiation",
    title:
      "Across space, water changes phase, structure, and reactivity depending on energy, pressure, and environment.",
    summary:
      "Water is unusual because its behavior changes dramatically across different planetary settings. In vacuum it sublimates easily, under radiation it splits into radicals, under high pressure it can form exotic ice phases, and in rocky interiors it becomes a solvent for mineral reactions. This flexibility is exactly why water matters so much in planetary science: it is not only a sign of habitability, but a driver of geology, chemistry, and climate.",
    image: waterIceImage,
    formulas: [
      {
        label: "Phase relation",
        tex: "P = f(T)",
      },
      {
        label: "Radiation energy",
        tex: "E = h\\nu",
      },
      {
        label: "Clausius-Clapeyron form",
        tex: "\\frac{dP}{dT} = \\frac{L}{T\\Delta V}",
      },
    ],
    points: [
      { name: "Exotic ices", role: "High-pressure phases can form deep inside icy worlds" },
      { name: "Radicals", role: "Water splitting produces highly reactive intermediates" },
      { name: "Geochemistry", role: "Liquid water drives alteration of rock and salts" },
      { name: "Life search", role: "Water links energy, transport, and biochemistry" },
    ],
  },
];

// Water environments
const waterEnvironmentTable = [
  {
    world: "Interstellar clouds",
    state: "Ice + trace vapor",
    temp: "10-30 K",
    pressure: "Extremely low",
    chemistry: "Surface hydrogenation on dust grains",
    lifeValue: "Primordial water reservoir",
  },
  {
    world: "Moon poles",
    state: "Water ice",
    temp: "Very low",
    pressure: "Near vacuum",
    chemistry: "Cold-trapped preservation, slow radiation processing",
    lifeValue: "Resource and delivery history",
  },
  {
    world: "Mars poles",
    state: "Water ice + seasonal frost",
    temp: "Low",
    pressure: "Thin atmosphere",
    chemistry: "Sublimation, deposition, dust-ice cycling",
    lifeValue: "Climate record and accessible water",
  },
  {
    world: "Europa",
    state: "Surface ice + subsurface ocean",
    temp: "Surface very low",
    pressure: "Ocean pressure high below crust",
    chemistry: "Radiolysis, salt-water exchange, oxidant transport",
    lifeValue: "Major astrobiology target",
  },
  {
    world: "Comets",
    state: "Frozen volatiles",
    temp: "Very low to warming near Sun",
    pressure: "Near vacuum",
    chemistry: "Sublimation and organic-water release",
    lifeValue: "Water and organics delivery",
  },
  {
    world: "Planetary interiors",
    state: "Liquid / high-pressure ice",
    temp: "Variable",
    pressure: "High",
    chemistry: "Water-rock interaction, mineral alteration",
    lifeValue: "Long-term chemical energy source",
  },
];

// Reference formulas
const waterFormulas = [
  {
    label: "Water formation on grains",
    tex: "\\text{O} + 2\\text{H} \\rightarrow \\text{H}_2\\text{O}",
  },
  {
    label: "Sublimation enthalpy relation",
    tex: "\\ln P = -\\frac{\\Delta H}{RT} + C",
  },
  {
    label: "Clausius-Clapeyron",
    tex: "\\frac{dP}{dT} = \\frac{L}{T\\Delta V}",
  },
  {
    label: "Radiolysis of water",
    tex: "\\text{H}_2\\text{O} \\rightarrow \\text{H}^\\bullet + \\text{OH}^\\bullet",
  },
  {
    label: "Hydrogen peroxide production",
    tex: "2\\text{OH}^\\bullet \\rightarrow \\text{H}_2\\text{O}_2",
  },
  {
    label: "Water autoionization",
    tex: "2\\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_3\\text{O}^+ + \\text{OH}^-",
  },
  {
    label: "Vapor flux concept",
    tex: "J \\propto P_{vap}\\sqrt{\\frac{1}{T}}",
  },
  {
    label: "Phase boundary idea",
    tex: "\\text{ice} \\rightleftharpoons \\text{liquid} \\rightleftharpoons \\text{vapor}",
  },
];

// Key water chemistry directory
const notableWaterTopics = [
  {
    name: "Hydroxyl Radical",
    formula: "OH•",
    type: "Reactive intermediate",
    key: "Produced when water is broken by radiation; drives oxidizing chemistry",
    significance: "Important in ice chemistry and planetary surface processing",
  },
  {
    name: "Hydrogen Peroxide",
    formula: "H2O2",
    type: "Oxidant",
    key: "Can form when irradiated water ice recombines through radical pathways",
    significance: "Relevant to Europa and other icy surfaces under radiation",
  },
  {
    name: "Hydronium",
    formula: "H3O+",
    type: "Aqueous ion",
    key: "Represents proton transfer and acid-base behavior in liquid water systems",
    significance: "Crucial when discussing water chemistry in oceans and brines",
  },
  {
    name: "Heavy Water",
    formula: "D2O",
    type: "Isotopic variant",
    key: "Deuterium-rich water helps trace the origin and thermal history of ices",
    significance: "Useful in comparing planetary and interstellar water reservoirs",
  },
  {
    name: "Briny Water",
    formula: "H2O + salts",
    type: "Planetary solution",
    key: "Salts can depress freezing point and extend liquid stability",
    significance: "Important for Mars and ocean worlds",
  },
  {
    name: "High-Pressure Ice",
    formula: "H2O (ice phases)",
    type: "Exotic solid",
    key: "Water can adopt multiple crystal structures under extreme pressure",
    significance: "Expected in large icy moons and water-rich exoplanets",
  },
  {
    name: "Water Vapor",
    formula: "H2O(g)",
    type: "Gas phase",
    key: "Observed in clouds, disks, comet comae, and planetary atmospheres",
    significance: "Traces active transport and sublimation",
  },
  {
    name: "Ice Mantles",
    formula: "H2O(s)",
    type: "Frozen reservoir",
    key: "Dust-grain coatings store water and host cold chemistry in space",
    significance: "The starting point for many preplanetary reactions",
  },
];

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

function AbundanceDot({ level }) {
  const map = {
    Extreme: 5,
    High: 4,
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
            background: i <= filled ? "#c8a96e" : "rgba(200,169,110,0.15)",
          }}
        />
      ))}
    </div>
  );
}

// Page
export default function WaterChemistryBeyondEarth() {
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
          alt="Water chemistry beyond Earth"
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
              "linear-gradient(to bottom, rgba(8,11,20,0.52) 0%, rgba(8,11,20,0.2) 34%, rgba(8,11,20,0.88) 78%, rgba(8,11,20,1) 100%)",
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
              maxWidth: "920px",
            }}
          >
            Water chemistry
            <br />
            <span style={{ fontStyle: "italic", color: "#c8a96e" }}>
              beyond Earth
            </span>
            <br />
            shapes ice, oceans,
            <br />
            atmospheres, and life.
          </h1>
          <p
            style={{
              fontSize: "1.02rem",
              lineHeight: 1.82,
              color: "rgba(240,236,228,0.74)",
              maxWidth: "620px",
              marginBottom: "2.25rem",
            }}
          >
            Water ice exists on the Moon, Europa, Mars' poles, and even in
            interstellar clouds. Explore how H2O behaves under extreme cold,
            radiation, and pressure - and why it remains the single most
            important chemical clue in the search for life.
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
              ["4", "Water stories"],
              ["6", "Environments"],
              ["8", "Reference formulas"],
              ["8", "Key water topics"],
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

      {/* WATER STORIES */}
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
            Water Across Space
          </p>
          <h2
            style={{
              fontSize: "clamp(1.6rem,3vw,2.4rem)",
              fontWeight: 400,
              color: "#111",
              lineHeight: 1.2,
            }}
          >
            Four ways water changes character as it moves from interstellar ice
            to polar deposits, hidden oceans, and irradiated planetary surfaces.
          </h2>
        </div>

        <div
          style={{ maxWidth: "1200px", display: "flex", flexDirection: "column" }}
        >
          {waterStories.map((story, i) => (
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
                  i === waterStories.length - 1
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
                      Key Effects
                    </p>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "0.5rem",
                      }}
                    >
                      {story.points.map((item) => (
                        <ElementTag
                          key={item.name}
                          name={item.name}
                          role={item.role}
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
                      Key Effects
                    </p>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "0.5rem",
                      }}
                    >
                      {story.points.map((item) => (
                        <ElementTag
                          key={item.name}
                          name={item.name}
                          role={item.role}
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

      {/* OCEAN WORLDS SECTION */}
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
                Why Water Matters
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
                Water is not only a sign of habitability. It is the medium that
                lets chemistry travel, react, dissolve, and evolve.
              </h2>
              <p
                style={{
                  fontSize: "0.95rem",
                  lineHeight: 1.85,
                  color: "rgba(240,236,228,0.58)",
                  marginBottom: "1.5rem",
                }}
              >
                Water can store heat, dissolve ions, transport reactants,
                reshape minerals, and create chemical gradients that living
                systems can exploit. On worlds like Europa, even the interaction
                between radiation at the surface and liquid water below may
                generate oxidants and energy-bearing compounds. That is why
                water remains the central target in planetary exploration: where
                water is stable, chemistry becomes more flexible, and the odds
                for complex systems rise dramatically.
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
                    label: "Solvent power",
                    value: "Water dissolves salts, gases, and organic compounds",
                  },
                  {
                    label: "Thermal stability",
                    value: "It buffers temperature more effectively than most planetary fluids",
                  },
                  {
                    label: "Chemical transport",
                    value: "It moves ions and reactants through crusts, oceans, and pores",
                  },
                  {
                    label: "Life relevance",
                    value: "Known biology depends on water-linked chemistry at every scale",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}
                  >
                    <div
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background: "#c8a96e",
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <span style={{ fontSize: "0.8rem", color: "#f0ece4" }}>
                        {item.label}
                      </span>
                      <span
                        style={{
                          fontSize: "0.75rem",
                          color: "rgba(240,236,228,0.45)",
                          marginLeft: "0.5rem",
                        }}
                      >
                        — {item.value}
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
                src={europaImage}
                alt="Ocean worlds and water chemistry"
                style={{
                  width: "100%",
                  display: "block",
                  objectFit: "cover",
                  maxHeight: "420px",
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
                  Ocean worlds are prime targets because water can connect
                  radiation chemistry, salts, minerals, and possible biology
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WATER ENVIRONMENT TABLE */}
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
            Water Environments
          </p>
          <h2
            style={{
              fontSize: "clamp(1.4rem,2.5vw,2rem)",
              fontWeight: 400,
              color: "#f0ece4",
              lineHeight: 1.25,
              marginBottom: "2.5rem",
              maxWidth: "700px",
            }}
          >
            Water is not the same substance everywhere. Its phase, chemistry,
            and biological potential depend entirely on environment.
          </h2>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{ width: "100%", borderCollapse: "collapse", minWidth: "860px" }}
            >
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(200,169,110,0.3)" }}>
                  {[
                    "World / Region",
                    "Water State",
                    "Temperature",
                    "Pressure",
                    "Dominant Chemistry",
                    "Life Relevance",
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
                {waterEnvironmentTable.map((row, i) => (
                  <tr
                    key={row.world}
                    style={{
                      borderBottom: "1px solid rgba(200,169,110,0.07)",
                      background:
                        i % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent",
                    }}
                  >
                    <td
                      style={{ padding: "0.9rem", fontSize: "0.85rem", color: "#f0ece4" }}
                    >
                      {row.world}
                    </td>
                    <td
                      style={{
                        padding: "0.9rem",
                        fontSize: "0.82rem",
                        color: "#c8a96e",
                      }}
                    >
                      {row.state}
                    </td>
                    <td
                      style={{
                        padding: "0.9rem",
                        fontSize: "0.8rem",
                        color: "rgba(240,236,228,0.45)",
                      }}
                    >
                      {row.temp}
                    </td>
                    <td
                      style={{
                        padding: "0.9rem",
                        fontSize: "0.8rem",
                        color: "rgba(240,236,228,0.45)",
                      }}
                    >
                      {row.pressure}
                    </td>
                    <td style={{ padding: "0.9rem" }}>
                      <AbundanceDot
                        level={
                          row.chemistry.includes("hydrogenation")
                            ? "High"
                            : row.chemistry.includes("preservation")
                            ? "Moderate"
                            : row.chemistry.includes("Radiolysis")
                            ? "Extreme"
                            : row.chemistry.includes("Sublimation")
                            ? "Moderate"
                            : row.chemistry.includes("Water-rock")
                            ? "High"
                            : "Low"
                        }
                      />
                    </td>
                    <td
                      style={{
                        padding: "0.9rem",
                        fontSize: "0.78rem",
                        color: "rgba(240,236,228,0.45)",
                        lineHeight: 1.4,
                      }}
                    >
                      {row.lifeValue}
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
            ● = relative intensity or richness of active water-driven chemistry.
          </p>
        </div>
      </section>

      {/* REFERENCE FORMULAS */}
      <section
        style={{
          background: "#0e1220",
          padding: "5rem clamp(1rem,5vw,2.5rem)",
          borderTop: "1px solid rgba(200,169,110,0.12)",
          borderBottom: "1px solid rgba(200,169,110,0.12)",
        }}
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
              maxWidth: "700px",
            }}
          >
            The chemistry of extraterrestrial water is shaped by formation,
            phase change, radiolysis, vapor pressure, and acid-base behavior.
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
            {waterFormulas.map((f) => (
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

      {/* KEY WATER TOPICS */}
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
            Key Water Topics
          </p>
          <h2
            style={{
              fontSize: "clamp(1.4rem,2.5vw,2rem)",
              fontWeight: 400,
              color: "#1a1208",
              lineHeight: 1.25,
              marginBottom: "2.5rem",
              maxWidth: "700px",
            }}
          >
            These water-related species and states are central to planetary
            chemistry, ocean-world science, and the search for life.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
              gap: "1.5rem",
            }}
          >
            {notableWaterTopics.map((topic) => (
              <div
                key={topic.name}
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
                    {topic.type}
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
                  {topic.name}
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
                    Formula:
                  </span>
                  <span style={{ fontSize: "0.78rem", color: "#8d6e35" }}>
                    {topic.formula}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "0.85rem",
                    lineHeight: 1.75,
                    color: "rgba(26,18,8,0.65)",
                  }}
                >
                  {topic.key}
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
                    {topic.significance}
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
