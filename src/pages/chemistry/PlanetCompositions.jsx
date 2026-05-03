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
  "https://images.imagerenderer.com/images/artworkimages/mediumlarge/2/sun-and-nine-planets-orbiting-adventtr.jpg";

// Main planet stories — alternating layout
const planetStories = [
  {
    tag: "Mercury",
    title: "A world stripped bare — almost no atmosphere, a giant iron core, and ancient cratered crust.",
    summary:
      "Mercury's surface is composed primarily of silicate rocks and minerals, very similar to lunar highlands. Its oversized iron-nickel core makes up roughly 85% of the planet's radius — the largest core-to-planet ratio in the solar system. The thin exosphere is not a true atmosphere: it is a stream of atoms blasted off the surface by solar wind and micrometeorite impacts, containing oxygen, sodium, hydrogen, helium, and potassium. The MESSENGER spacecraft detected magnesium, calcium, and sulfur as significant surface elements. Mercury's high density (5,430 kg/m³) despite its small size is direct evidence of its iron-heavy interior.",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg",
    compounds: [
      { name: "Core", formula: "\\text{Fe-Ni core} \\approx 85\\%\\;r_{\\text{planet}}" },
      { name: "Exosphere (dominant species)", formula: "\\text{O},\\;\\text{Na},\\;\\text{H}_2,\\;\\text{He},\\;\\text{K}" },
      { name: "Surface oxide (pyroxene)", formula: "\\text{MgSiO}_3 \\;\\&\\; \\text{FeSiO}_3" },
    ],
    atmos: [
      { gas: "Oxygen", pct: "42%" },
      { gas: "Sodium", pct: "29%" },
      { gas: "Hydrogen", pct: "22%" },
      { gas: "Helium", pct: "6%" },
      { gas: "Potassium", pct: "0.5%" },
    ],
  },
  {
    tag: "Venus",
    title: "The most chemically hostile atmosphere in the solar system — CO₂, sulfuric acid, and crushing pressure.",
    summary:
      "Venus has an atmosphere 90 times denser than Earth's, composed almost entirely of carbon dioxide with clouds of sulfuric acid droplets at 48–70 km altitude. The runaway greenhouse effect drives surface temperatures to 465 °C — hot enough to melt lead. The surface is covered in basaltic volcanic plains, with highland regions of tessera terrain and thousands of volcanic features. Venus's lack of a magnetic field means the solar wind directly strips its upper atmosphere. The Venera landers found basalt-like rocks enriched in potassium, uranium, and thorium — evidence of active or recent volcanism.",
    image: "https://s3-us-west-2.amazonaws.com/courses-images/wp-content/uploads/sites/1095/2016/11/03155530/OSC_Astro_10_03_Atmosphere.jpg",
    compounds: [
      { name: "Dominant atmosphere", formula: "\\text{CO}_2 \\approx 96.5\\%,\\;\\text{N}_2 \\approx 3.5\\%" },
      { name: "Cloud layer (sulfuric acid)", formula: "\\text{H}_2\\text{SO}_4 \\;\\text{droplets at 48--70 km}" },
      { name: "Surface basalt (anorthosite)", formula: "\\text{CaAl}_2\\text{Si}_2\\text{O}_8\\;\\text{(plagioclase feldspar)}" },
    ],
    atmos: [
      { gas: "Carbon Dioxide", pct: "96.5%" },
      { gas: "Nitrogen", pct: "3.5%" },
      { gas: "Sulfur Dioxide", pct: "0.015%" },
      { gas: "Argon", pct: "0.007%" },
      { gas: "Water Vapour", pct: "0.002%" },
    ],
  },
  {
    tag: "Earth",
    title: "The only known world where chemistry supports liquid water, plate tectonics, and life.",
    summary:
      "Earth's atmosphere is uniquely nitrogen-oxygen dominated — a direct product of biological activity over billions of years. Photosynthesis by cyanobacteria produced the Great Oxidation Event ~2.4 billion years ago, raising O₂ from trace levels to 21%. The crust is mostly silicate minerals and oxides; the mantle is predominantly olivine (Mg,Fe)₂SiO₄; and the inner core is a solid iron-nickel alloy. The carbon cycle — CO₂ absorbed by oceans and rock weathering, released by volcanism — regulates surface temperature on geological timescales. Earth's oceans hold 96.5% water (H₂O) with ~3.5% dissolved salts, dominated by sodium chloride.",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg",
    compounds: [
      { name: "Atmosphere (dominant)", formula: "\\text{N}_2 \\approx 78\\%,\\;\\text{O}_2 \\approx 21\\%,\\;\\text{Ar} \\approx 0.93\\%" },
      { name: "Mantle mineral (olivine)", formula: "(\\text{Mg,Fe})_2\\text{SiO}_4" },
      { name: "Seawater salinity", formula: "\\text{NaCl} + \\text{MgCl}_2 \\approx 3.5\\%\\;\\text{by mass}" },
    ],
    atmos: [
      { gas: "Nitrogen", pct: "78.08%" },
      { gas: "Oxygen", pct: "20.95%" },
      { gas: "Argon", pct: "0.93%" },
      { gas: "Carbon Dioxide", pct: "0.042%" },
      { gas: "Water Vapour", pct: "0–4%" },
    ],
  },
  {
    tag: "Mars",
    title: "A cold, oxidised desert — iron-rich dust, a thin CO₂ sky, and ancient chemistry preserved in rock.",
    summary:
      "Mars's red colour comes from iron(III) oxide — rust — that coats the regolith globally. The thin atmosphere (less than 1% of Earth's pressure) is mostly CO₂ with traces of nitrogen, argon, and water vapour. Seasonal CO₂ frost caps grow and shrink at the poles. The Curiosity and Perseverance rovers have detected perchlorate salts, sulfates, carbonates, and silicates in the soil — evidence of past aqueous chemistry when liquid water was stable. The presence of calcium perchlorate (Ca(ClO₄)₂) is particularly significant: it depresses the freezing point of brine and might allow transient liquid water even today.",
    image: "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/mars/mars2020-raw-images/pub/ods/surface/sol/00950/ids/edr/browse/fcam/FRF_0950_0751287970_068ECM_N0461870FHAZ02418_01_295J01_1200.jpg",
    compounds: [
      { name: "Atmosphere (dominant)", formula: "\\text{CO}_2 \\approx 95.3\\%,\\;\\text{N}_2 \\approx 2.6\\%,\\;\\text{Ar} \\approx 1.9\\%" },
      { name: "Regolith iron oxide (rust)", formula: "\\text{Fe}_2\\text{O}_3 \\;\\text{(hematite, goethite)}" },
      { name: "Perchlorate brine (antifreeze)", formula: "\\text{Ca(ClO}_4)_2 \\cdot n\\text{H}_2\\text{O}" },
    ],
    atmos: [
      { gas: "Carbon Dioxide", pct: "95.32%" },
      { gas: "Nitrogen", pct: "2.6%" },
      { gas: "Argon", pct: "1.9%" },
      { gas: "Oxygen", pct: "0.16%" },
      { gas: "Carbon Monoxide", pct: "0.08%" },
    ],
  },
];

// Outer planets compact cards
const outerPlanets = [
  {
    name: "Jupiter",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg",
    type: "Gas Giant",
    summary: "Jupiter is 90% hydrogen and 10% helium by number of molecules — almost a failed star. Deeper layers compress hydrogen into a metallic fluid that conducts electricity and generates the planet's powerful magnetic field. The coloured bands are clouds of ammonia ice (white), ammonium hydrosulfide (brown/red), and water ice (deep blue) at different altitude layers.",
    compounds: [
      { name: "Atmosphere", formula: "\\text{H}_2 \\approx 89\\%,\\;\\text{He} \\approx 10\\%,\\;\\text{CH}_4,\\;\\text{NH}_3" },
      { name: "Cloud tops (ammonia ice)", formula: "\\text{NH}_3\\;\\text{(ice crystals)}" },
      { name: "Deep layer (amm. hydrosulfide)", formula: "\\text{NH}_4\\text{SH}" },
    ],
    atmos: [
      { gas: "Hydrogen", pct: "89.8%" },
      { gas: "Helium", pct: "10.2%" },
      { gas: "Methane", pct: "0.3%" },
      { gas: "Ammonia", pct: "0.026%" },
    ],
  },
  {
    name: "Saturn",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg",
    type: "Gas Giant",
    summary: "Saturn's composition is nearly identical to Jupiter's, but its lower gravity means its atmosphere is more extended and its cloud layers less compressed. Its rings are 90–95% water ice particles with rocky debris. The moon Titan's nitrogen-methane atmosphere is thicker than Earth's, and Enceladus erupts water-ice geysers — making the Saturnian system chemically extraordinary.",
    compounds: [
      { name: "Atmosphere", formula: "\\text{H}_2 \\approx 96\\%,\\;\\text{He} \\approx 3\\%,\\;\\text{CH}_4,\\;\\text{NH}_3" },
      { name: "Ring composition", formula: "\\text{H}_2\\text{O (ice)} \\approx 90\\text{--}95\\%" },
      { name: "Titan atmosphere", formula: "\\text{N}_2 \\approx 95\\%,\\;\\text{CH}_4 \\approx 5\\%" },
    ],
    atmos: [
      { gas: "Hydrogen", pct: "96.3%" },
      { gas: "Helium", pct: "3.25%" },
      { gas: "Methane", pct: "0.45%" },
      { gas: "Ammonia", pct: "0.0125%" },
    ],
  },
  {
    name: "Uranus",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg",
    type: "Ice Giant",
    summary: "Uranus is an ice giant — its interior is a hot, dense fluid of water, methane, and ammonia ices under extreme pressure, not hydrogen gas. Methane in the upper atmosphere absorbs red wavelengths and reflects blue-green light, giving Uranus its distinctive cyan colour. The 'ices' inside are not frozen solid: they are superionic or fluid phases under conditions that have no Earth equivalent.",
    compounds: [
      { name: "Atmosphere", formula: "\\text{H}_2 \\approx 83\\%,\\;\\text{He} \\approx 15\\%,\\;\\text{CH}_4 \\approx 2.3\\%" },
      { name: "Interior (superionic ice)", formula: "\\text{H}_2\\text{O} + \\text{CH}_4 + \\text{NH}_3 \\;\\text{(fluid phase)}" },
      { name: "Colour source (methane)", formula: "\\text{CH}_4 \\;\\text{absorbs } \\lambda > 600\\;\\text{nm}" },
    ],
    atmos: [
      { gas: "Hydrogen", pct: "82.5%" },
      { gas: "Helium", pct: "15.2%" },
      { gas: "Methane", pct: "2.3%" },
      { gas: "Hydrogen Deuteride", pct: "0.009%" },
    ],
  },
  {
    name: "Neptune",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg",
    type: "Ice Giant",
    summary: "Neptune shares Uranus's ice-giant interior but has more internal heat and a more dynamic atmosphere. Its deep blue colour comes from methane absorption, enhanced by an unknown additional absorber not yet identified. The moon Triton — captured from the Kuiper Belt — has a nitrogen-ice surface and a thin nitrogen atmosphere, making it the coldest measured surface in the solar system at −235 °C.",
    compounds: [
      { name: "Atmosphere", formula: "\\text{H}_2 \\approx 80\\%,\\;\\text{He} \\approx 19\\%,\\;\\text{CH}_4 \\approx 1.5\\%" },
      { name: "Triton surface (nitrogen ice)", formula: "\\text{N}_2 \\;\\text{(ice)},\\;\\text{CH}_4,\\;\\text{CO ice}" },
      { name: "Interior (water-ammonia ocean)", formula: "\\text{H}_2\\text{O} + \\text{NH}_3 \\;\\text{(ionic fluid)}" },
    ],
    atmos: [
      { gas: "Hydrogen", pct: "80%" },
      { gas: "Helium", pct: "19%" },
      { gas: "Methane", pct: "1.5%" },
      { gas: "Hydrogen Deuteride", pct: "0.019%" },
    ],
  },
];

// Reference formulas — greenhouse, equilibrium, composition chemistry
const referenceFormulas = [
  { label: "Greenhouse Effect (CO₂ dominance)", tex: "\\Delta T = \\lambda \\cdot \\Delta F \\quad [\\text{K}]" },
  { label: "Planetary Equilibrium Temperature", tex: "T_{eq} = T_\\odot \\left(\\frac{R_\\odot}{2d}\\right)^{1/2}(1-A)^{1/4}" },
  { label: "Scale Height (atmosphere)", tex: "H = \\frac{k_B T}{m g}" },
  { label: "Jeans Escape (gas loss criterion)", tex: "\\lambda_J = \\frac{G M m}{k_B T r}" },
  { label: "Silicate Weathering (CO₂ sink)", tex: "\\text{CaSiO}_3 + \\text{CO}_2 \\longrightarrow \\text{CaCO}_3 + \\text{SiO}_2" },
  { label: "Water Photolysis (O₂ source)", tex: "2\\,\\text{H}_2\\text{O} \\xrightarrow{h\\nu} 2\\,\\text{H}_2 + \\text{O}_2" },
  { label: "Sabatier (CO₂→CH₄)", tex: "\\text{CO}_2 + 4\\,\\text{H}_2 \\rightarrow \\text{CH}_4 + 2\\,\\text{H}_2\\text{O}" },
  { label: "Iron Oxidation (Mars rust)", tex: "4\\,\\text{Fe} + 3\\,\\text{O}_2 \\longrightarrow 2\\,\\text{Fe}_2\\text{O}_3" },
];

// ─── Sub-components ─────────────────────────────────────────────────────────

// Atmosphere bar chart (pure CSS)
function AtmosBar({ atmos }) {
  const colors = ["#c8a96e", "#8d6e35", "#6b4f1a", "rgba(200,169,110,0.45)", "rgba(200,169,110,0.25)"];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginTop: "0.5rem" }}>
      {atmos.map((item, i) => {
        const pctNum = parseFloat(item.pct);
        const barWidth = Math.max(4, Math.min(100, pctNum > 50 ? pctNum : pctNum * 1.8));
        return (
          <div key={item.gas} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ width: "130px", fontSize: "0.72rem", color: "rgba(26,18,8,0.7)", flexShrink: 0 }}>{item.gas}</div>
            <div style={{ flex: 1, background: "rgba(141,110,53,0.1)", borderRadius: "2px", height: "6px" }}>
              <div style={{ width: `${barWidth}%`, height: "100%", background: colors[i] || colors[4], borderRadius: "2px", transition: "width 0.6s ease" }} />
            </div>
            <div style={{ width: "46px", fontSize: "0.72rem", color: "#8d6e35", textAlign: "right", flexShrink: 0 }}>{item.pct}</div>
          </div>
        );
      })}
    </div>
  );
}

function AtmosBarDark({ atmos }) {
  const colors = ["#c8a96e", "#8d6e35", "rgba(200,169,110,0.6)", "rgba(200,169,110,0.4)", "rgba(200,169,110,0.25)"];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginTop: "0.5rem" }}>
      {atmos.map((item, i) => {
        const pctNum = parseFloat(item.pct);
        const barWidth = Math.max(4, Math.min(100, pctNum > 50 ? pctNum : pctNum * 1.8));
        return (
          <div key={item.gas} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ width: "130px", fontSize: "0.72rem", color: "rgba(240,236,228,0.55)", flexShrink: 0 }}>{item.gas}</div>
            <div style={{ flex: 1, background: "rgba(200,169,110,0.08)", borderRadius: "2px", height: "6px" }}>
              <div style={{ width: `${barWidth}%`, height: "100%", background: colors[i] || colors[4], borderRadius: "2px" }} />
            </div>
            <div style={{ width: "46px", fontSize: "0.72rem", color: "#c8a96e", textAlign: "right", flexShrink: 0 }}>{item.pct}</div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────
export default function PlanetCompositions() {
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
          alt="Planets of the solar system"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", zIndex: 0 }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(8,11,20,0.52) 0%, rgba(8,11,20,0.18) 34%, rgba(8,11,20,0.84) 78%, rgba(8,11,20,1) 100%)", zIndex: 1 }} />
        <div style={{ position: "relative", zIndex: 2, padding: "0 clamp(1rem,5vw,2.5rem) 4.5rem", maxWidth: "980px" }}>
          <h1 style={{ fontSize: "clamp(2.2rem,5.8vw,5.2rem)", fontWeight: 400, lineHeight: 1.08, color: "#f0ece4", letterSpacing: "-0.015em", marginBottom: "1.6rem", maxWidth: "900px" }}>
            What every planet
            <br />
            <span style={{ fontStyle: "italic", color: "#c8a96e" }}>is actually made of —</span>
            <br />
            atmosphere, crust, core,
            <br />
            and chemistry.
          </h1>
          <p style={{ fontSize: "1.02rem", lineHeight: 1.82, color: "rgba(240,236,228,0.74)", maxWidth: "580px", marginBottom: "2.25rem" }}>
            From Mercury's iron core to Neptune's superionic water-ammonia interior — every planet has a distinct chemical fingerprint shaped by distance from the Sun, planetary formation, and billions of years of geology.
          </p>
          <div style={{ display: "flex", gap: "clamp(1.5rem,4vw,3rem)", flexWrap: "wrap", borderTop: "1px solid rgba(200,169,110,0.22)", paddingTop: "1.8rem" }}>
            {[["4", "Terrestrial planets"], ["4", "Gas & ice giants"], ["8", "Reference formulas"], ["8+", "Chemical compounds"]].map(([num, label]) => (
              <div key={label}>
                <p style={{ fontSize: "1.7rem", color: "#c8a96e", lineHeight: 1, marginBottom: "0.42rem" }}>{num}</p>
                <p style={{ fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(240,236,228,0.5)" }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TERRESTRIAL PLANETS ── */}
      <section style={{ background: "#ffffff", padding: "5rem clamp(1rem,5vw,2.5rem)" }}>
        <div style={{ marginBottom: "3rem", maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "0.75rem" }}>Terrestrial Planets</p>
          <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)", fontWeight: 400, color: "#111", lineHeight: 1.2 }}>Mercury, Venus, Earth and Mars — rocky worlds, each with a completely different chemistry.</h2>
        </div>

        <div style={{ maxWidth: "1200px", display: "flex", flexDirection: "column" }}>
          {planetStories.map((planet, i) => (
            <article
              key={planet.tag}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 400px), 1fr))",
                gap: "clamp(1.5rem,4vw,3rem)",
                alignItems: "start",
                padding: "3.5rem 0",
                borderTop: "1px solid rgba(0,0,0,0.1)",
                borderBottom: i === planetStories.length - 1 ? "1px solid rgba(0,0,0,0.1)" : "none",
              }}
            >
              {/* Odd → image left */}
              {i % 2 !== 0 && (
                <div>
                  <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                    <img src={planet.image} alt={planet.tag} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  </div>
                  {/* Atmosphere bars */}
                  <div style={{ marginTop: "1.5rem", padding: "1.25rem", background: "rgba(141,110,53,0.04)", border: "1px solid rgba(141,110,53,0.12)" }}>
                    <p style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "0.9rem" }}>Atmospheric Composition</p>
                    <AtmosBar atmos={planet.atmos} />
                  </div>
                </div>
              )}

              {/* Text + formulas */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <p style={{ fontSize: "0.62rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#8d6e35" }}>{planet.tag}</p>
                <h3 style={{ fontSize: "clamp(1.3rem,2.5vw,2rem)", fontWeight: 400, color: "#111", lineHeight: 1.25, letterSpacing: "-0.01em" }}>{planet.title}</h3>
                <p style={{ fontSize: "0.95rem", lineHeight: 1.85, color: "rgba(0,0,0,0.62)", fontFamily: "'Georgia', serif" }}>{planet.summary}</p>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginTop: "0.25rem" }}>
                  {planet.compounds.map((c) => (
                    <div key={c.name} style={{ padding: "1rem 1.25rem", background: "rgba(0,0,0,0.03)", borderLeft: "2px solid rgba(141,110,53,0.75)" }}>
                      <p style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "0.6rem" }}>{c.name}</p>
                      <BlockFormula tex={c.formula} color="#1a1208" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Even → image right */}
              {i % 2 === 0 && (
                <div>
                  <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                    <img src={planet.image} alt={planet.tag} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  </div>
                  <div style={{ marginTop: "1.5rem", padding: "1.25rem", background: "rgba(141,110,53,0.04)", border: "1px solid rgba(141,110,53,0.12)" }}>
                    <p style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "0.9rem" }}>Atmospheric Composition</p>
                    <AtmosBar atmos={planet.atmos} />
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* ── REFERENCE FORMULAS ── */}
      <section style={{ background: "#0e1220", padding: "4rem clamp(1rem,5vw,2.5rem)", borderTop: "1px solid rgba(200,169,110,0.12)", borderBottom: "1px solid rgba(200,169,110,0.12)" }}>
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "0.75rem" }}>Reference Formulas</p>
          <h2 style={{ fontSize: "clamp(1.4rem,2.5vw,2rem)", fontWeight: 400, color: "#f0ece4", lineHeight: 1.25, marginBottom: "2.5rem", maxWidth: "680px" }}>The chemical and atmospheric equations that govern composition, loss, and transformation on every world.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))", gap: "1px", border: "1px solid rgba(200,169,110,0.1)" }}>
            {referenceFormulas.map((f) => (
              <div key={f.label} style={{ padding: "1.75rem 1.5rem", background: "rgba(255,255,255,0.02)", borderRight: "1px solid rgba(200,169,110,0.08)", borderBottom: "1px solid rgba(200,169,110,0.08)" }}>
                <p style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(200,169,110,0.65)", marginBottom: "0.85rem" }}>{f.label}</p>
                <BlockFormula tex={f.tex} color="#f0ece4" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUTER PLANETS ── */}
      <section style={{ background: "#080b14", padding: "5rem clamp(1rem,5vw,2.5rem)" }}>
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "1rem" }}>Gas & Ice Giants</p>
          <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.6rem)", fontWeight: 400, color: "#f0ece4", lineHeight: 1.25, marginBottom: "3rem", maxWidth: "680px" }}>Jupiter, Saturn, Uranus, Neptune — worlds of hydrogen, helium, and exotic chemistry under crushing pressure.</h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {outerPlanets.map((planet, i) => (
              <div
                key={planet.name}
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 380px), 1fr))",
                  gap: "clamp(1.5rem,4vw,3rem)",
                  alignItems: "start",
                  padding: "3rem 0",
                  borderTop: "1px solid rgba(200,169,110,0.1)",
                  borderBottom: i === outerPlanets.length - 1 ? "1px solid rgba(200,169,110,0.1)" : "none",
                }}
              >
                {i % 2 !== 0 && (
                  <div>
                    <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                      <img src={planet.image} alt={planet.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    </div>
                    <div style={{ marginTop: "1.25rem", padding: "1.25rem", background: "rgba(200,169,110,0.03)", border: "1px solid rgba(200,169,110,0.1)" }}>
                      <p style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(200,169,110,0.55)", marginBottom: "0.9rem" }}>Atmospheric Composition</p>
                      <AtmosBarDark atmos={planet.atmos} />
                    </div>
                  </div>
                )}

                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                    <p style={{ fontSize: "0.62rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#c8a96e" }}>{planet.name}</p>
                    <span style={{ fontSize: "0.58rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,169,110,0.4)", padding: "0.2rem 0.6rem", border: "1px solid rgba(200,169,110,0.2)" }}>{planet.type}</span>
                  </div>
                  <p style={{ fontSize: "0.95rem", lineHeight: 1.85, color: "rgba(240,236,228,0.62)", fontFamily: "'Georgia', serif" }}>{planet.summary}</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                    {planet.compounds.map((c) => (
                      <div key={c.name} style={{ padding: "1rem 1.25rem", background: "rgba(200,169,110,0.04)", borderLeft: "2px solid rgba(200,169,110,0.5)" }}>
                        <p style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(200,169,110,0.65)", marginBottom: "0.6rem" }}>{c.name}</p>
                        <BlockFormula tex={c.formula} color="#c8a96e" />
                      </div>
                    ))}
                  </div>
                </div>

                {i % 2 === 0 && (
                  <div>
                    <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                      <img src={planet.image} alt={planet.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    </div>
                    <div style={{ marginTop: "1.25rem", padding: "1.25rem", background: "rgba(200,169,110,0.03)", border: "1px solid rgba(200,169,110,0.1)" }}>
                      <p style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(200,169,110,0.55)", marginBottom: "0.9rem" }}>Atmospheric Composition</p>
                      <AtmosBarDark atmos={planet.atmos} />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUICK COMPARISON TABLE ── */}
      <section style={{ background: "#f5f0e8", padding: "5rem clamp(1rem,5vw,2.5rem)" }}>
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "1rem" }}>All Planets Compared</p>
          <h2 style={{ fontSize: "clamp(1.4rem,2.5vw,2rem)", fontWeight: 400, color: "#1a1208", lineHeight: 1.25, marginBottom: "2.5rem", maxWidth: "680px" }}>Primary atmospheric gas, dominant surface or interior material, and key chemical trait — all eight worlds at a glance.</h2>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "700px" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid rgba(141,110,53,0.3)" }}>
                  {["Planet", "Type", "Dominant Atmos. Gas", "Surface / Interior", "Key Chemical Trait"].map((h) => (
                    <th key={h} style={{ padding: "0.85rem 1rem", textAlign: "left", fontSize: "0.55rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "#8d6e35", fontWeight: 400 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Mercury", "Terrestrial", "Na, O (exosphere)", "Iron-nickel core + silicate crust", "Largest core/radius ratio in solar system"],
                  ["Venus", "Terrestrial", "CO₂ (96.5%)", "Basaltic volcanic plains", "Sulfuric acid clouds; extreme greenhouse"],
                  ["Earth", "Terrestrial", "N₂ (78%), O₂ (21%)", "Olivine mantle + Fe-Ni core", "Only world with biologically produced O₂"],
                  ["Mars", "Terrestrial", "CO₂ (95.3%)", "Fe₂O₃ regolith (rust)", "Perchlorate salts; ancient aqueous chemistry"],
                  ["Jupiter", "Gas Giant", "H₂ (89.8%)", "Metallic hydrogen interior", "Ammonia ice clouds; no solid surface"],
                  ["Saturn", "Gas Giant", "H₂ (96.3%)", "H₂O ice rings", "Rings 90–95% water ice; Titan has CH₄ seas"],
                  ["Uranus", "Ice Giant", "H₂ (82.5%), He, CH₄", "Superionic H₂O/NH₃/CH₄ fluid", "Methane gives cyan colour; sideways tilt"],
                  ["Neptune", "Ice Giant", "H₂ (80%), He, CH₄", "Ionic H₂O-NH₃ ocean", "Unknown blue absorber beyond methane"],
                ].map((row, i) => (
                  <tr key={row[0]} style={{ borderBottom: "1px solid rgba(141,110,53,0.1)", background: i % 2 === 0 ? "rgba(141,110,53,0.03)" : "#ffffff" }}>
                    {row.map((cell, j) => (
                      <td key={j} style={{ padding: "0.95rem 1rem", fontSize: j === 0 ? "0.9rem" : "0.82rem", color: j === 0 ? "#1a1208" : "rgba(26,18,8,0.65)", fontWeight: j === 0 ? 500 : 400, lineHeight: 1.5 }}>{cell}</td>
                    ))}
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