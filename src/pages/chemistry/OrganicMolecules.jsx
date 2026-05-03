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
  "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia03/pia03538/PIA03538.jpg?w=2526&h=1827&fit=clip&crop=faces%2Cfocalpoint";

const chiralImage =
  "https://astrobiology.nasa.gov/uploads/filer_public_thumbnails/filer_public/5f/a6/5fa6b586-4348-4a88-8d62-470d68060a1e/b2m_nrao_cropped.jpg__1240x510_q85_subsampling-2.jpg";

const nebulaImage =
  "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia03/pia03538/PIA03538.jpg?w=2526&h=1827&fit=clip&crop=faces%2Cfocalpoint";

// Story cards
const moleculeStories = [
  {
    tag: "Polycyclic Aromatic Hydrocarbons",
    title:
      "Giant carbon-ring molecules are widespread in space and may be among the oldest organic structures in galaxies.",
    summary:
      "Polycyclic aromatic hydrocarbons, or PAHs, are large molecules built from fused carbon rings with hydrogen atoms along the edges. NASA observations have shown that PAHs were present in the early universe and are common in galaxies like the Milky Way. They are important because they store carbon, absorb ultraviolet radiation, re-radiate energy in the infrared, and may help seed the chemistry that later becomes more biologically relevant organic matter.",
    image: heroImage,
    formulas: [
      {
        label: "Generic PAH motif",
        tex: "\\text{C}_x\\text{H}_y",
      },
      {
        label: "Simple aromatic ring",
        tex: "\\text{C}_6\\text{H}_6",
      },
      {
        label: "Photoionization idea",
        tex: "\\text{PAH} + h\\nu \\rightarrow \\text{PAH}^+ + e^-",
      },
    ],
    highlights: [
      { name: "Carbon rings", role: "Stable aromatic skeletons in harsh radiation fields" },
      { name: "Infrared signatures", role: "How astronomers identify PAHs across space" },
      { name: "UV processing", role: "Can ionize, fragment, or chemically activate molecules" },
      { name: "Star formation", role: "PAHs help trace dusty star-forming regions" },
    ],
  },
  {
    tag: "Amino Acids in Meteorites",
    title:
      "Protein-building molecules have been found in carbon-rich meteorites, hinting that prebiotic chemistry began before Earth formed.",
    summary:
      "Amino acids are among the strongest pieces of evidence that biologically important chemistry can happen off Earth. Carbon-rich meteorites have preserved many amino acids and related compounds, showing that parent bodies such as asteroids hosted active organic chemistry. These molecules likely formed through a combination of interstellar precursors, water-rock alteration, and heating inside primitive bodies. This means some of life's raw ingredients may have reached early Earth already assembled.",
    image: chiralImage,
    formulas: [
      {
        label: "General amino acid form",
        tex: "\\text{NH}_2\\text{-CHR-COOH}",
      },
      {
        label: "Glycine",
        tex: "\\text{NH}_2\\text{-CH}_2\\text{-COOH}",
      },
      {
        label: "Strecker-type pathway idea",
        tex: "\\text{RCHO} + \\text{HCN} + \\text{NH}_3 + 2\\text{H}_2\\text{O} \\rightarrow \\text{NH}_2\\text{CHRCOOH}",
      },
    ],
    highlights: [
      { name: "Glycine", role: "Simplest amino acid and a benchmark prebiotic molecule" },
      { name: "Carbonaceous meteorites", role: "Natural archives of primitive organic chemistry" },
      { name: "Water alteration", role: "Helps transform simple precursors into richer organics" },
      { name: "Extraterrestrial delivery", role: "Possible source of prebiotic molecules on early Earth" },
    ],
  },
  {
    tag: "Sugars and Prebiotic Organics",
    title:
      "Meteorites contain bio-essential sugars, including ribose, linking space chemistry to the chemistry of RNA.",
    summary:
      "NASA-supported studies have identified sugars such as ribose, arabinose, and xylose in carbon-rich meteorites. Ribose is especially important because it is a central component of RNA. This discovery matters because it adds sugars to the list of biologically relevant molecules already found in extraterrestrial material, alongside amino acids and nucleobase-related compounds. The result strengthens the idea that key molecular ingredients for life are not unique to Earth.",
    image: heroImage,
    formulas: [
      {
        label: "Ribose formula",
        tex: "\\text{C}_5\\text{H}_{10}\\text{O}_5",
      },
      {
        label: "Formaldehyde polymerization concept",
        tex: "n\\,\\text{HCHO} \\rightarrow \\text{sugars}",
      },
      {
        label: "RNA sugar backbone unit",
        tex: "\\text{Ribose} \\subset \\text{RNA}",
      },
    ],
    highlights: [
      { name: "Ribose", role: "A crucial sugar in RNA chemistry" },
      { name: "Aldehyde precursors", role: "Simple carbonyl compounds that can build larger organics" },
      { name: "Meteorite evidence", role: "Shows sugars can survive extraterrestrial histories" },
      { name: "Prebiotic relevance", role: "Connects space chemistry to information-carrying molecules" },
    ],
  },
  {
    tag: "Chirality in Space",
    title:
      "A chiral molecule has been detected in interstellar space, opening a path to studying molecular handedness before life begins.",
    summary:
      "NASA Astrobiology highlighted the detection of propylene oxide in Sagittarius B2, a massive star-forming region near the center of the Milky Way. Propylene oxide is a chiral molecule, meaning it can exist in left-handed and right-handed forms. Chirality matters profoundly in biology because life on Earth strongly favors one handedness for many molecular families. Finding a chiral molecule in space suggests that the roots of biochemical handedness may reach back to interstellar chemistry itself.",
    image: chiralImage,
    formulas: [
      {
        label: "Propylene oxide",
        tex: "\\text{CH}_3\\text{CHOCH}_2",
      },
      {
        label: "Mirror-image concept",
        tex: "\\text{L-molecule} \\neq \\text{R-molecule}",
      },
      {
        label: "Homochirality question",
        tex: "\\text{L} \\gg \\text{R} \\; ?",
      },
    ],
    highlights: [
      { name: "Propylene oxide", role: "First chiral molecule identified in interstellar space" },
      { name: "Sagittarius B2", role: "A chemically rich star-forming cloud" },
      { name: "Handedness", role: "Important for amino acids, sugars, and biochemistry" },
      { name: "Origins of life", role: "Raises the possibility that chirality has cosmic roots" },
    ],
  },
];

// Molecule directory
const notableMolecules = [
  {
    name: "Benzene",
    formula: "C6H6",
    type: "Aromatic ring",
    role: "Basic aromatic scaffold related to larger PAHs",
    found: "Interstellar and circumstellar chemistry contexts",
  },
  {
    name: "Naphthalene-like PAHs",
    formula: "C10H8",
    type: "PAH family",
    role: "Representative fused-ring organics tied to infrared emission features",
    found: "Dusty galactic environments",
  },
  {
    name: "Glycine",
    formula: "NH2CH2COOH",
    type: "Amino acid",
    role: "Simplest amino acid, central in origin-of-life discussions",
    found: "Meteorites and comet-related chemistry discussions",
  },
  {
    name: "Ribose",
    formula: "C5H10O5",
    type: "Sugar",
    role: "RNA-associated sugar found in meteorites",
    found: "Carbon-rich meteorites",
  },
  {
    name: "Hexamethylenetetramine",
    formula: "C6H12N4",
    type: "Prebiotic precursor",
    role: "Can release ammonia and formaldehyde in altered asteroids",
    found: "Carbon-rich meteorites",
  },
  {
    name: "Propylene Oxide",
    formula: "CH3CHOCH2",
    type: "Chiral molecule",
    role: "Important for studying molecular handedness in space",
    found: "Sagittarius B2",
  },
  {
    name: "Formaldehyde",
    formula: "H2CO",
    type: "Carbonyl precursor",
    role: "Feeds pathways to sugars and more complex organics",
    found: "Interstellar clouds and cometary chemistry",
  },
  {
    name: "Hydrogen Cyanide",
    formula: "HCN",
    type: "Reactive precursor",
    role: "Important feedstock for amino acid and nucleobase pathways",
    found: "Interstellar and planetary chemistry",
  },
];

// Environment table
const environmentTable = [
  {
    place: "Diffuse interstellar medium",
    temp: "50-100 K",
    organics: "Simple molecules, ions, radicals",
    dominant: "Photochemistry",
    delivery: "Gas-phase processing",
  },
  {
    place: "Dense molecular cloud",
    temp: "10-30 K",
    organics: "Ices, aldehydes, alcohols, nitriles",
    dominant: "Surface chemistry on dust grains",
    delivery: "Freeze-out plus radiation processing",
  },
  {
    place: "Star-forming regions",
    temp: "30-200 K",
    organics: "Complex organics, chiral candidates",
    dominant: "Heating and desorption",
    delivery: "Molecules released from grain mantles",
  },
  {
    place: "Primitive asteroids",
    temp: "Variable",
    organics: "Amino acids, sugars, HMT-related chemistry",
    dominant: "Aqueous alteration",
    delivery: "Meteorites to young planets",
  },
  {
    place: "Comets",
    temp: "Very low to warming near Sun",
    organics: "Volatiles and carbon-rich residues",
    dominant: "Sublimation and UV exposure",
    delivery: "Impact and dust transport",
  },
  {
    place: "Meteorites on Earth",
    temp: "Post-arrival sample",
    organics: "Preserved extraterrestrial signatures",
    dominant: "Laboratory identification",
    delivery: "Direct evidence of prebiotic import",
  },
];

// Reference formulas
const organicFormulas = [
  {
    label: "Aromatic stabilization idea",
    tex: "\\pi\\text{-electron delocalization}",
  },
  {
    label: "Photodissociation",
    tex: "\\text{AB} + h\\nu \\rightarrow \\text{A}^\\bullet + \\text{B}^\\bullet",
  },
  {
    label: "Hydrogenation on grains",
    tex: "\\text{X} + \\text{H} \\rightarrow \\text{XH}",
  },
  {
    label: "Formaldehyde to larger organics",
    tex: "\\text{H}_2\\text{CO} \\rightarrow \\text{complex organics}",
  },
  {
    label: "Protonated molecule formation",
    tex: "\\text{M} + \\text{H}^+ \\rightarrow \\text{MH}^+",
  },
  {
    label: "Cosmic ray ionization",
    tex: "\\text{M} + \\text{CR} \\rightarrow \\text{M}^+ + e^-",
  },
  {
    label: "Ammonia release from HMT concept",
    tex: "\\text{C}_6\\text{H}_{12}\\text{N}_4 + \\text{H}_2\\text{O} \\rightarrow \\text{NH}_3 + \\text{HCHO} + \\cdots",
  },
  {
    label: "Amino acid backbone",
    tex: "\\text{NH}_2\\text{-CHR-COOH}",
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
    VeryHigh: 5,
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
export default function OrganicMoleculesDeepSpace() {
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
          alt="Organic molecules in deep space"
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
              "linear-gradient(to bottom, rgba(8,11,20,0.55) 0%, rgba(8,11,20,0.2) 34%, rgba(8,11,20,0.88) 78%, rgba(8,11,20,1) 100%)",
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
            Organic molecules
            <br />
            <span style={{ fontStyle: "italic", color: "#c8a96e" }}>
              in deep space
            </span>
            <br />
            may carry the chemistry
            <br />
            life began with.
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
            Complex carbon-based molecules like amino acids, polycyclic aromatic
            hydrocarbons, and even sugars have been found in meteorites and
            nebulae. The deeper question is no longer whether organic chemistry
            exists in space, but how universal and chemically fertile it really
            is.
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
              ["4", "Organic stories"],
              ["8", "Key molecules"],
              ["8", "Reaction formulas"],
              ["6", "Space environments"],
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

      {/* ORGANIC STORIES */}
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
            Organic Chemistry In Space
          </p>
          <h2
            style={{
              fontSize: "clamp(1.6rem,3vw,2.4rem)",
              fontWeight: 400,
              color: "#111",
              lineHeight: 1.2,
            }}
          >
            Four major lines of evidence suggest that deep space chemistry is
            capable of building, preserving, and transporting life's raw
            molecular ingredients.
          </h2>
        </div>

        <div
          style={{ maxWidth: "1200px", display: "flex", flexDirection: "column" }}
        >
          {moleculeStories.map((story, i) => (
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
                  i === moleculeStories.length - 1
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
                      Key Molecules
                    </p>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "0.5rem",
                      }}
                    >
                      {story.highlights.map((item) => (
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
                      Key Molecules
                    </p>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "0.5rem",
                      }}
                    >
                      {story.highlights.map((item) => (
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

      {/* CHIRALITY SECTION */}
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
                Molecular Handedness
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
                Chirality may connect interstellar chemistry directly to one of
                biology's deepest asymmetries.
              </h2>
              <p
                style={{
                  fontSize: "0.95rem",
                  lineHeight: 1.85,
                  color: "rgba(240,236,228,0.58)",
                  marginBottom: "1.5rem",
                }}
              >
                A chiral molecule called propylene oxide has been identified in
                the star-forming region Sagittarius B2. That matters because
                biological systems on Earth do not use mirror-image molecules
                equally. Amino acids and sugars show strong handedness in living
                chemistry, and a cosmic origin for part of that bias remains one
                of the most fascinating ideas in astrobiology.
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
                    label: "Chiral molecule",
                    value: "Propylene oxide in interstellar space",
                  },
                  {
                    label: "Biological importance",
                    value: "Life uses strongly preferred molecular handedness",
                  },
                  {
                    label: "Astrobiology impact",
                    value: "Suggests prebiotic asymmetry may begin before planets form",
                  },
                  {
                    label: "Next question",
                    value: "Whether space chemistry can bias left- or right-handed forms",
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
                src={chiralImage}
                alt="Chiral molecule detected in interstellar space"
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
                  Propylene oxide detection opened a new way to study chirality
                  before life begins
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ORGANIC DISTRIBUTION TABLE */}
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
            Organic Environments
          </p>
          <h2
            style={{
              fontSize: "clamp(1.4rem,2.5vw,2rem)",
              fontWeight: 400,
              color: "#f0ece4",
              lineHeight: 1.25,
              marginBottom: "2.5rem",
              maxWidth: "690px",
            }}
          >
            Organic molecules show up across multiple cosmic environments, and
            each one favors a different chemistry.
          </h2>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{ width: "100%", borderCollapse: "collapse", minWidth: "820px" }}
            >
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(200,169,110,0.3)" }}>
                  {[
                    "Environment",
                    "Temperature",
                    "Organic Inventory",
                    "Dominant Chemistry",
                    "Delivery Path",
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
                    key={row.place}
                    style={{
                      borderBottom: "1px solid rgba(200,169,110,0.07)",
                      background:
                        i % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent",
                    }}
                  >
                    <td
                      style={{ padding: "0.9rem", fontSize: "0.85rem", color: "#f0ece4" }}
                    >
                      {row.place}
                    </td>
                    <td
                      style={{
                        padding: "0.9rem",
                        fontSize: "0.84rem",
                        color: "#c8a96e",
                      }}
                    >
                      {row.temp}
                    </td>
                    <td
                      style={{
                        padding: "0.9rem",
                        fontSize: "0.8rem",
                        color: "rgba(240,236,228,0.55)",
                      }}
                    >
                      {row.organics}
                    </td>
                    <td style={{ padding: "0.9rem" }}>
                      <AbundanceDot
                        level={
                          row.dominant === "Photochemistry"
                            ? "Moderate"
                            : row.dominant === "Surface chemistry on dust grains"
                            ? "VeryHigh"
                            : row.dominant === "Heating and desorption"
                            ? "High"
                            : row.dominant === "Aqueous alteration"
                            ? "High"
                            : row.dominant === "Sublimation and UV exposure"
                            ? "Moderate"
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
                      {row.delivery}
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
            ● = relative chemical activity across these organic environments.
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
            Deep-space organic chemistry is traced through radiation,
            ionization, hydrogenation, aromatic stability, and prebiotic
            reaction pathways.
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
            {organicFormulas.map((f) => (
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

      {/* NOTABLE MOLECULES */}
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
            Notable Molecules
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
            These molecules sit near the center of the modern story linking deep
            space organics to asteroids, meteorites, and the origin of life.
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
                    {molecule.type}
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
                  {molecule.name}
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
                    {molecule.found}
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
