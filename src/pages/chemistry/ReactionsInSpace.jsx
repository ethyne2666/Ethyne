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
  "https://scx2.b-cdn.net/gfx/news/2019/howacidsbeha.jpg";

const lifeMoleculesImage =
  "https://www.newscientist.com/article/mg22029390-800-cosmic-chemistry-lifes-molecules-are-made-in-space/";

const originOfLifeImage =
  "https://cdn.mos.cms.futurecdn.net/j2r6ojsHYbwYtFXiaGWRzD.jpg";

const reactionStories = [
  {
    tag: "Acids in Interstellar Clouds",
    title:
      "Even in near-vacuum, acids can form, survive on icy grains, and drive surprisingly complex chemistry.",
    summary:
      "Interstellar space is incredibly thin, cold, and hostile, yet acids such as formic acid and related proton-donating species are still detected in molecular clouds. They do not behave the way they do in liquid water on Earth. Instead of dissolving and freely ionizing, they tend to form on dust-grain ice surfaces, react through radiation-driven pathways, and participate in proton-transfer chemistry when energetic particles or ultraviolet light trigger molecular rearrangements.",
    image: heroImage,
    formulas: [
      {
        label: "Formic acid",
        tex: "\\text{HCOOH}",
      },
      {
        label: "Proton transfer idea",
        tex: "\\text{HA} + \\text{B} \\rightarrow \\text{A}^- + \\text{BH}^+",
      },
      {
        label: "Ionization in energetic environments",
        tex: "\\text{HA} + h\\nu \\rightarrow \\text{HA}^+ + e^-",
      },
    ],
    points: [
      "No bulk liquid means acid-base behavior is surface-based or gas-phase.",
      "Ultraviolet radiation can break bonds and create reactive ions.",
      "Icy dust grains act like tiny reaction chambers in deep space.",
    ],
  },
  {
    tag: "Cosmic Chemistry and Life",
    title:
      "Some of the building blocks of biology appear to be assembled long before planets fully form.",
    summary:
      "Astronomers and astrochemists have found organic molecules in star-forming regions, protoplanetary disks, and meteorites. In these settings, acids, alcohols, aldehydes, nitriles, and water-bearing ices take part in slow but persistent chemistry. Reactions are often driven by radiation, catalytic mineral surfaces, and freeze-thaw-like cycling rather than warm liquid conditions. That means chemistry linked to life's precursors can begin in space itself, not only on planetary surfaces.",
    image: lifeMoleculesImage,
    formulas: [
      {
        label: "Methanol formation route",
        tex: "\\text{CO} \\xrightarrow[\\text{H}]{\\text{grain surface}} \\text{H}_2\\text{CO} \\xrightarrow[\\text{H}]{} \\text{CH}_3\\text{OH}",
      },
      {
        label: "Amino acid backbone pattern",
        tex: "\\text{NH}_2\\text{-CHR-COOH}",
      },
      {
        label: "Carboxylic acid group",
        tex: "\\text{-COOH}",
      },
    ],
    points: [
      "Carbon-rich ices become chemically richer under UV light.",
      "Meteorites preserve molecules formed before Earth existed.",
      "Acid-bearing organics help link simple molecules to biochemistry.",
    ],
  },
  {
    tag: "Radiation-Driven Reactions",
    title:
      "In space, energy often comes not from heat, but from photons, cosmic rays, and charged particles.",
    summary:
      "On Earth, many acid reactions depend on solvents, temperature, and frequent molecular collisions. In space, those conditions are sparse, so radiation becomes the main engine. Ultraviolet photons can photodissociate molecules, while cosmic rays ionize matter and create radicals that react far faster than neutral species. This is why chemically important transformations can still happen in environments only a few degrees above absolute zero.",
    image: originOfLifeImage,
    formulas: [
      {
        label: "Photodissociation",
        tex: "\\text{AB} + h\\nu \\rightarrow \\text{A}^\\bullet + \\text{B}^\\bullet",
      },
      {
        label: "Ion-molecule reaction",
        tex: "\\text{X}^+ + \\text{Y} \\rightarrow \\text{XY}^+",
      },
      {
        label: "Reaction rate idea",
        tex: "r = k[A][B]",
      },
    ],
    points: [
      "Radicals are short-lived but extremely reactive.",
      "Ion-molecule chemistry dominates many cold interstellar regions.",
      "Low temperature slows many pathways but does not stop all chemistry.",
    ],
  },
  {
    tag: "Acids on Icy Worlds and Comets",
    title:
      "Frozen surfaces preserve reactants and expose them to long-term chemistry under sunlight and radiation.",
    summary:
      "Comets, icy moons, and outer solar system bodies provide ideal laboratories for acid-related chemistry. Carboxylic acids, carbon dioxide, ammonia, sulfur-bearing compounds, and water ice may coexist in layered frozen mixtures. When radiation strikes those surfaces, new molecules can form and then remain trapped for long periods. Later heating during impacts, orbital changes, or atmospheric entry can release these compounds into more active chemical environments.",
    image: heroImage,
    formulas: [
      {
        label: "Carbonic acid formation",
        tex: "\\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_2\\text{CO}_3",
      },
      {
        label: "Sulfuric acid idea",
        tex: "\\text{SO}_3 + \\text{H}_2\\text{O} \\rightarrow \\text{H}_2\\text{SO}_4",
      },
      {
        label: "Sublimation-driven release",
        tex: "\\text{ice} \\rightarrow \\text{gas}",
      },
    ],
    points: [
      "Ices store molecules that would be unstable in warmer settings.",
      "Comets can transport prebiotic chemistry across planetary systems.",
      "Acid chemistry matters for both geology and astrobiology.",
    ],
  },
];

const environmentTable = [
  {
    environment: "Diffuse interstellar medium",
    temp: "50-100 K",
    pressure: "Extremely low",
    chemistry: "Ion and radical dominated",
    acidRole: "Rare gas-phase proton donors, transient ions",
    driver: "UV radiation",
  },
  {
    environment: "Dense molecular cloud",
    temp: "10-30 K",
    pressure: "Very low",
    chemistry: "Ice-surface reactions",
    acidRole: "Formic acid and related organics on grains",
    driver: "Cosmic rays + dust surfaces",
  },
  {
    environment: "Protoplanetary disk",
    temp: "20-300 K",
    pressure: "Low",
    chemistry: "Layered gas-ice chemistry",
    acidRole: "Organics assemble and redistribute",
    driver: "UV, shocks, accretion heating",
  },
  {
    environment: "Comet nucleus",
    temp: "30-200 K",
    pressure: "Near vacuum",
    chemistry: "Frozen volatile mixtures",
    acidRole: "Preserved acids and acid precursors",
    driver: "Solar heating",
  },
  {
    environment: "Icy moon surface",
    temp: "70-140 K",
    pressure: "Very low",
    chemistry: "Radiolysis and frozen reactions",
    acidRole: "Oxidants, sulfur compounds, carbonic systems",
    driver: "Charged particle bombardment",
  },
  {
    environment: "Meteorite parent body",
    temp: "Variable",
    pressure: "Rock/ice interior",
    chemistry: "Aqueous alteration possible",
    acidRole: "Organic acids in primitive materials",
    driver: "Water-rock interaction",
  },
];

const reactionFormulas = [
  {
    label: "Arrhenius relation",
    tex: "k = A e^{-E_a/RT}",
  },
  {
    label: "Acid dissociation constant",
    tex: "K_a = \\frac{[\\text{H}^+][\\text{A}^-]}{[\\text{HA}]}",
  },
  {
    label: "Photon energy",
    tex: "E = h\\nu",
  },
  {
    label: "Radiative association",
    tex: "\\text{A} + \\text{B} \\rightarrow \\text{AB} + h\\nu",
  },
  {
    label: "Surface residence concept",
    tex: "\\tau \\propto e^{E_b/kT}",
  },
  {
    label: "Cosmic-ray ionization idea",
    tex: "\\text{M} + \\text{CR} \\rightarrow \\text{M}^+ + e^-",
  },
  {
    label: "Hydrogenation on grains",
    tex: "\\text{X} + \\text{H} \\rightarrow \\text{XH}",
  },
  {
    label: "Equilibrium of carbonic acid",
    tex: "\\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_2\\text{CO}_3",
  },
];

const notableMolecules = [
  {
    name: "Formic Acid",
    formula: "HCOOH",
    role: "Simplest carboxylic acid detected in space-related chemistry",
    context: "Found in star-forming regions and cometary chemistry discussions",
  },
  {
    name: "Acetic Acid",
    formula: "CH3COOH",
    role: "A more complex organic acid relevant to prebiotic pathways",
    context: "Shows that larger oxygen-bearing organics can form in space",
  },
  {
    name: "Carbonic Acid",
    formula: "H2CO3",
    role: "Important when CO2 and water interact in icy environments",
    context: "Relevant to frozen planetary and moon surfaces",
  },
  {
    name: "Hydrogen Cyanide",
    formula: "HCN",
    role: "Not an acid in the usual classroom sense, but crucial to prebiotic chemistry",
    context: "Central to pathways that lead toward amino acids and nucleobases",
  },
  {
    name: "Methanol",
    formula: "CH3OH",
    role: "A benchmark organic formed efficiently on icy dust grains",
    context: "Helps trace how simple carbon chemistry becomes more complex",
  },
  {
    name: "Ammonia",
    formula: "NH3",
    role: "Key base that participates in proton-transfer reactions",
    context: "Balances acid chemistry in ices and gas-phase astrochemistry",
  },
  {
    name: "Water",
    formula: "H2O",
    role: "Essential solvent precursor and ice matrix for many reactions",
    context: "Dominant ingredient in many dust-grain mantles and icy bodies",
  },
  {
    name: "Sulfuric Acid Precursors",
    formula: "SO2 / SO3",
    role: "Important for sulfur-rich planetary and moon chemistry",
    context: "Linked to oxidizing icy surfaces and harsh atmospheric chemistry",
  },
];

function InfoTag({ title, text }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.28rem",
        padding: "0.8rem 0.95rem",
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
        {title}
      </span>
      <span
        style={{
          fontSize: "0.7rem",
          color: "rgba(26,18,8,0.58)",
          lineHeight: 1.45,
        }}
      >
        {text}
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
    Minimal: 1,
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

export default function ReactionsInSpace() {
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
          alt="How acids behave in interstellar space"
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
              "linear-gradient(to bottom, rgba(8,11,20,0.48) 0%, rgba(8,11,20,0.18) 32%, rgba(8,11,20,0.9) 76%, rgba(8,11,20,1) 100%)",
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
            How chemicals and acids
            <br />
            <span style={{ fontStyle: "italic", color: "#c8a96e" }}>
              react in space
            </span>
            <br />
            beyond atmosphere,
            <br />
            pressure, and oceans.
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
            In deep space, chemistry is driven less by liquid solvents and more
            by radiation, ice surfaces, radicals, and rare molecular collisions.
            Acids still matter there, but they behave in ways that are very
            different from ordinary chemistry on Earth.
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
              ["4", "Reaction stories"],
              ["6", "Space environments"],
              ["8", "Reference formulas"],
              ["8", "Key molecules"],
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

      {/* STORIES */}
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
            Space Reactions
          </p>
          <h2
            style={{
              fontSize: "clamp(1.6rem,3vw,2.4rem)",
              fontWeight: 400,
              color: "#111",
              lineHeight: 1.2,
            }}
          >
            Four ways chemical and acid behavior changes once matter leaves the
            familiar conditions of Earth.
          </h2>
        </div>

        <div
          style={{ maxWidth: "1200px", display: "flex", flexDirection: "column" }}
        >
          {reactionStories.map((story, i) => (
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
                  i === reactionStories.length - 1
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
                        gridTemplateColumns: "1fr",
                        gap: "0.5rem",
                      }}
                    >
                      {story.points.map((point) => (
                        <InfoTag key={point} title="Reaction shift" text={point} />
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
                        gridTemplateColumns: "1fr",
                        gap: "0.5rem",
                      }}
                    >
                      {story.points.map((point) => (
                        <InfoTag key={point} title="Reaction shift" text={point} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* COSMIC CHEMISTRY IMAGE */}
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
                Cosmic Chemistry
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
                The chemistry of space is slow, sparse, and still surprisingly
                creative.
              </h2>
              <p
                style={{
                  fontSize: "0.95rem",
                  lineHeight: 1.85,
                  color: "rgba(240,236,228,0.58)",
                  marginBottom: "1.5rem",
                }}
              >
                Most reactions in space happen under conditions that would seem
                hopeless in a normal lab: very low pressure, very low
                temperature, and very few collisions. Yet ice mantles, mineral
                grains, ultraviolet light, cosmic rays, and long timescales make
                molecular evolution possible. This is why acids, alcohols,
                nitriles, and other organics are now treated as part of a
                continuous story linking stars, planets, meteorites, and the
                chemistry of life.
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
                    label: "Low temperature",
                    value: "Many reactions slow down, but radicals remain important",
                  },
                  {
                    label: "Low pressure",
                    value: "Gas-phase collisions are rare and selective",
                  },
                  {
                    label: "Ice surfaces",
                    value: "Dust grains let molecules stick, meet, and react",
                  },
                  {
                    label: "Radiation",
                    value: "UV and cosmic rays replace heat as major drivers",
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
                src={originOfLifeImage}
                alt="Chemical reactions in space and origin of life"
                style={{
                  width: "100%",
                  display: "block",
                  objectFit: "cover",
                  maxHeight: "430px",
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
                  New studies suggest space chemistry may shape prebiotic
                  pathways earlier than expected
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ENVIRONMENT TABLE */}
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
            Reaction Environments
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
            The same molecule behaves differently depending on whether it is in
            a cloud, a disk, an ice sheet, or a comet.
          </h2>

          <div style={{ overflowX: "auto" }}>
            <table
              style={{ width: "100%", borderCollapse: "collapse", minWidth: "860px" }}
            >
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(200,169,110,0.3)" }}>
                  {[
                    "Environment",
                    "Temperature",
                    "Pressure",
                    "Chemistry Mode",
                    "Acid Role",
                    "Main Driver",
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
                {environmentTable.map((row, i) => (
                  <tr
                    key={row.environment}
                    style={{
                      borderBottom: "1px solid rgba(200,169,110,0.07)",
                      background:
                        i % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent",
                    }}
                  >
                    <td
                      style={{ padding: "0.9rem", fontSize: "0.85rem", color: "#f0ece4" }}
                    >
                      {row.environment}
                    </td>
                    <td
                      style={{
                        padding: "0.9rem",
                        fontSize: "0.82rem",
                        color: "#c8a96e",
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
                    <td
                      style={{
                        padding: "0.9rem",
                        fontSize: "0.8rem",
                        color: "rgba(240,236,228,0.65)",
                      }}
                    >
                      {row.chemistry}
                    </td>
                    <td
                      style={{
                        padding: "0.9rem",
                        fontSize: "0.8rem",
                        color: "rgba(240,236,228,0.65)",
                      }}
                    >
                      {row.acidRole}
                    </td>
                    <td
                      style={{
                        padding: "0.9rem",
                        fontSize: "0.8rem",
                        color: "rgba(240,236,228,0.45)",
                      }}
                    >
                      {row.driver}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
              maxWidth: "680px",
            }}
          >
            Reaction equations used to think about acids, photons, radicals,
            rates, and molecular assembly in space.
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
            {reactionFormulas.map((f) => (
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

      {/* KEY MOLECULES */}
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
            Key Molecules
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
            Molecules that matter when we talk about acids, organics, and
            life-linked chemistry beyond Earth.
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
              gap: "1.5rem",
            }}
          >
            {notableMolecules.map((molecule) => (
              <div
                key={molecule.name}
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
                    alignItems: "center",
                    justifyContent: "space-between",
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
                    Key compound
                  </p>
                  <AbundanceDot
                    level={
                      molecule.name === "Water"
                        ? "Extreme"
                        : molecule.name === "Formic Acid" ||
                          molecule.name === "Methanol"
                        ? "High"
                        : "Moderate"
                    }
                  />
                </div>

                <h3
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 400,
                    color: "#1a1208",
                    lineHeight: 1.3,
                  }}
                >
                  {molecule.name}
                </h3>

                <div
                  style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}
                >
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
                    {molecule.formula}
                  </span>
                </div>

                <p
                  style={{
                    fontSize: "0.85rem",
                    lineHeight: 1.75,
                    color: "rgba(26,18,8,0.65)",
                  }}
                >
                  {molecule.role}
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
                    {molecule.context}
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
