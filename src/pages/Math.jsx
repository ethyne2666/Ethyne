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

// ─── Data ──────────────────────────────────────────────────────────────────
const heroImage =
  "https://aerospaceglobalnews.com/wp-content/uploads/2025/11/ISRO-Launch-scaled.jpg";

const mathStories = [
  {
    tag: "Rocket Launch",
    title: "Why every launch begins with force, mass, drag, gravity, and timing.",
    summary:
      "Rocket ascent is one of the clearest places to show how mathematics turns into motion. The Tsiolkovsky rocket equation is foundational — it tells you exactly how much propellant you need to achieve a given change in velocity, which is why every mission begins with mass budgets calculated down to the kilogram. Thrust-to-weight ratio must exceed 1.0 at liftoff, and the vehicle sheds mass continuously as propellant burns away.",
    image:
      "https://aerospaceglobalnews.com/wp-content/uploads/2025/11/ISRO-Launch-scaled.jpg",
    formulas: [
      { label: "Net Force on Launch", tex: "F_{\\text{net}} = T - D - mg" },
      { label: "Tsiolkovsky Rocket Equation", tex: "\\Delta v = v_e \\cdot \\ln\\!\\left(\\frac{m_0}{m_f}\\right)" },
      { label: "Thrust-to-Weight Ratio", tex: "\\text{TWR} = \\frac{T}{m \\cdot g_0}" },
    ],
    button: "Read Article",
  },
  {
    tag: "Reentry",
    title: "How velocity, angle, drag, and heat decide whether a spacecraft survives return.",
    summary:
      "Reentry is a math-heavy problem in motion through atmosphere. A capsule must slow down without burning up, and that depends on dynamic pressure, deceleration, and the geometry of the flight path. The stagnation-point heating rate is proportional to the cube of velocity — why even a small increase in reentry speed means dramatically more heat. Heat shield mass is a direct trade against entry corridor width.",
    image:
      "https://cdn.discovermagazine.com/assets/image/50179/shutterstock_1048543355-x.jpg",
    formulas: [
      { label: "Dynamic Pressure", tex: "q = \\frac{1}{2}\\,\\rho\\, v^2" },
      { label: "Aerodynamic Drag Force", tex: "D = C_D \\cdot A \\cdot q" },
      { label: "Stagnation Heating Rate", tex: "\\dot{Q} \\propto \\rho^{0.5}\\, v^3" },
    ],
    button: "Read Article",
  },
  {
    tag: "Orbiting",
    title: "Orbit happens when forward velocity and gravity stay in perfect balance.",
    summary:
      "At 400 km altitude the ISS travels at roughly 7.66 km/s. The Vis-viva equation lets engineers calculate speed at any point along an elliptical orbit — essential for planning Hohmann transfers, rendezvous maneuvers, and station-keeping burns. Kepler's Third Law links orbital period to semi-major axis and is the foundation for every mission timeline.",
    image:
      "https://www.esa.int/var/esa/storage/images/esa_multimedia/images/2018/10/edrs-a_in_geostationary_orbit/17721052-1-eng-GB/EDRS-A_in_geostationary_orbit_pillars.jpg",
    formulas: [
      { label: "Circular Orbital Speed", tex: "v = \\sqrt{\\frac{GM}{r}}" },
      { label: "Vis-viva Equation", tex: "v^2 = GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right)" },
      { label: "Orbital Period — Kepler III", tex: "T^2 = \\frac{4\\pi^2}{GM}\\,a^3" },
    ],
    button: "Read Article",
  },
  {
    tag: "Delta-V & Maneuvers",
    title: "Every orbital change has a cost — measured in velocity, not fuel.",
    summary:
      "Delta-V is the universal currency of spaceflight. A Hohmann transfer — the most fuel-efficient two-burn path between circular orbits — requires two precisely timed firings. Miss the window by even a few seconds and the geometry falls apart. Escape velocity is the minimum speed needed to break free of a gravitational field entirely, and the sphere of influence defines where one body's gravity dominates over another.",
    image:
      "https://akm-img-a-in.tosshub.com/businesstoday/images/story/202307/chandrayaan-3_0-sixteen_nine.jpg",
    formulas: [
      { label: "Hohmann Transfer — First Burn", tex: "\\Delta v_1 = \\sqrt{\\frac{GM}{r_1}}\\left(\\sqrt{\\frac{2r_2}{r_1+r_2}} - 1\\right)" },
      { label: "Escape Velocity", tex: "v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}" },
      { label: "Sphere of Influence", tex: "r_{\\text{SOI}} = a\\left(\\frac{m_{\\text{planet}}}{M_{\\text{star}}}\\right)^{2/5}" },
    ],
    button: "Read Article",
  },
];

const physicsTopics = [
  {
    title: "Newton's Second Law",
    tex: "F = ma",
    text: "Every kilogram accelerated upward requires net force above gravity. Newton's second law governs how thrust, drag, and gravity combine to produce the acceleration profile during ascent.",
  },
  {
    title: "Atmospheric Drag",
    tex: "D = \\tfrac{1}{2}\\,\\rho\\, v^2\\, C_D\\, A",
    text: "Drag grows with the square of velocity and with air density. Engineers minimize frontal cross-section and choose ascent profiles that reduce time spent in the lower, denser atmosphere.",
  },
  {
    title: "Gravitational Potential Energy",
    tex: "U = -\\frac{GMm}{r}",
    text: "Climbing away from Earth costs energy equal to the change in gravitational potential. The further the destination, the deeper the energy deficit the rocket must overcome.",
  },
  {
    title: "Conservation of Momentum",
    tex: "\\vec{p}_{\\,\\text{initial}} = \\vec{p}_{\\,\\text{final}}",
    text: "Rocket propulsion is momentum exchange. Exhaust gases ejected backward give the vehicle momentum forward. In vacuum there is no air to push against — momentum conservation is the only mechanism.",
  },
  {
    title: "Centripetal Acceleration",
    tex: "a_c = \\frac{v^2}{r}",
    text: "A satellite in circular orbit is continuously falling toward Earth, but its forward velocity keeps the surface curving away at exactly the same rate. Centripetal acceleration equals gravitational acceleration at orbital radius.",
  },
  {
    title: "Specific Impulse",
    tex: "I_{sp} = \\frac{F_{\\text{thrust}}}{\\dot{m}\\, g_0}",
    text: "Specific impulse measures how efficiently an engine uses propellant. Higher Isp means more thrust per unit of mass flow — the key figure of merit when comparing rocket engines.",
  },
  {
    title: "Reentry Kinetic Energy → Heat",
    tex: "E_k = \\tfrac{1}{2}mv^2 \\;\\longrightarrow\\; Q",
    text: "At orbital speeds the conversion of kinetic energy to thermal energy is intense — a capsule arriving at 11 km/s carries 200× more kinetic energy per unit mass than a rifle bullet.",
  },
  {
    title: "Doppler Tracking",
    tex: "\\frac{\\Delta f}{f} = \\frac{v_r}{c}",
    text: "Ground stations track spacecraft velocity by measuring the Doppler shift of radio signals. Even tiny frequency changes correspond to measurable radial velocities, enabling navigation at billions of kilometres.",
  },
];

const biologyTopics = [
  {
    title: "Bone Density Loss Rate",
    tex: "\\Delta \\rho_{\\text{bone}} \\approx -1\\text{ to }-2\\%\\;\\text{per month}",
    text: "Without gravity-driven loading, osteoblast activity falls and osteoclasts continue resorbing bone. Astronauts lose trabecular bone in the hip and spine at measurable rates that correlate directly with time in orbit.",
  },
  {
    title: "Fluid Redistribution",
    tex: "\\Delta P = \\rho\\, g\\, \\Delta h",
    text: "In microgravity the Δh term vanishes and roughly two litres of fluid shift headward — producing facial puffiness, raised intracranial pressure, and altered vision.",
  },
  {
    title: "Radiation Dose",
    tex: "H = D \\cdot W_R \\quad [\\text{Sv}]",
    text: "The ISS crew receives ~150–200 mSv per year — roughly 50× the average terrestrial dose. Beyond LEO, galactic cosmic rays and solar particle events increase dose dramatically.",
  },
  {
    title: "Muscle Atrophy",
    tex: "\\Delta M \\propto e^{-kt}",
    text: "Skeletal muscle mass declines exponentially without mechanical loading. The time constant k depends on the muscle group, and anti-atrophy exercise must be carefully prescribed to counter the loss.",
  },
  {
    title: "Cardiac Output",
    tex: "CO = HR \\times SV",
    text: "In microgravity preload drops as venous return changes and the heart remodels — becoming more spherical over months. Orthostatic intolerance on return is a direct consequence.",
  },
  {
    title: "Circadian Period",
    tex: "\\tau \\approx 24.2\\,\\text{h} \\;\\text{(free-running)}",
    text: "The ISS orbits 16 times per day, giving crew 16 sunrises. Without the normal light–dark cycle, free-running circadian rhythm drifts and cortisol, melatonin, and sleep architecture all become dysregulated.",
  },
  {
    title: "Intracranial Pressure",
    tex: "\\text{ICP}_{\\text{normal}} = 7\\text{--}15\\;\\text{mmHg}",
    text: "Spaceflight-associated neuro-ocular syndrome causes optic disc oedema and changes in eye shape. Sustained elevated ICP is now considered a primary long-duration risk for deep-space missions.",
  },
  {
    title: "EVA Oxygen Consumption",
    tex: "\\dot{V}_{O_2} = (F_{i_{O_2}} - F_{e_{O_2}}) \\times \\dot{V}_E",
    text: "A hard EVA task can push VO₂ to 1.5 L/min, directly setting how much oxygen the suit backpack must carry and how long the spacewalk can safely last.",
  },
];

const extraFormulas = [
  { label: "Kepler's Second Law", tex: "\\frac{dA}{dt} = \\frac{L}{2m} = \\text{const}" },
  { label: "Gravitational Time Dilation (GR)", tex: "\\frac{\\Delta t_f}{\\Delta t_\\infty} = \\sqrt{1 - \\frac{2GM}{rc^2}}" },
  { label: "Hill Sphere Radius", tex: "r_H \\approx a\\sqrt[3]{\\frac{m}{3M}}" },
  { label: "Rocket Mass Ratio", tex: "MR = \\frac{m_0}{m_f} = e^{\\,\\Delta v / v_e}" },
  { label: "Blackbody Equilibrium Temperature", tex: "T = \\left(\\frac{L}{4\\pi\\sigma d^2}\\right)^{1/4}" },
  { label: "Synodic Period", tex: "\\frac{1}{P_{\\text{syn}}} = \\left|\\frac{1}{P_1} - \\frac{1}{P_2}\\right|" },
  { label: "Lagrange Point L1 (approx)", tex: "r_{L_1} \\approx d\\sqrt[3]{\\frac{m}{3M}}" },
  { label: "Oberth Effect — Burn Energy Gain", tex: "\\Delta E_k = m\\,v\\,\\Delta v + \\tfrac{1}{2}m(\\Delta v)^2" },
];

// ─── Page Component ────────────────────────────────────────────────────────
export default function Math() {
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
          alt="Rocket launch"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", zIndex: 0 }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(8,11,20,0.48) 0%, rgba(8,11,20,0.18) 35%, rgba(8,11,20,0.84) 78%, rgba(8,11,20,1) 100%)", zIndex: 1 }} />
        <div style={{ position: "relative", zIndex: 2, padding: "0 clamp(1rem,5vw,2.5rem) 4.5rem", maxWidth: "980px", marginTop: "2rem" }}>
          <h1 style={{ fontSize: "clamp(2.2rem,5.8vw,5.2rem)", fontWeight: 400, lineHeight: 1.08, color: "#f0ece4", letterSpacing: "-0.015em", marginBottom: "1.6rem", maxWidth: "900px" }}>
            The mathematics behind
            <br />
            <span style={{ fontStyle: "italic", color: "#c8a96e" }}>launch, reentry, orbit,</span>
            <br />
            physics and biology
            <br />
            in spaceflight.
          </h1>
          <p style={{ fontSize: "1.02rem", lineHeight: 1.82, color: "rgba(240,236,228,0.74)", maxWidth: "560px", marginBottom: "2.25rem" }}>
            How equations, measurements, and scientific models explain what happens during launch, orbital travel, atmospheric return, and human life beyond Earth.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2.4rem" }}>
            <button style={{ padding: "0.85rem 2rem", background: "#c8a96e", color: "#080b14", border: "none", borderRadius: "2px", fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", fontWeight: 700 }}>Explore Math</button>
            <button style={{ padding: "0.85rem 2rem", background: "transparent", color: "#f0ece4", border: "1px solid rgba(240,236,228,0.3)", borderRadius: "2px", fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer" }}>Browse Topics</button>
          </div>
          <div style={{ display: "flex", gap: "clamp(1.5rem,4vw,3rem)", flexWrap: "wrap", borderTop: "1px solid rgba(200,169,110,0.22)", paddingTop: "1.8rem" }}>
            {[["4","Math stories"],["8","Physics themes"],["8","Biology themes"],["8","Reference formulas"]].map(([num, label]) => (
              <div key={label}>
                <p style={{ fontSize: "1.7rem", color: "#c8a96e", lineHeight: 1, marginBottom: "0.42rem" }}>{num}</p>
                <p style={{ fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(240,236,228,0.5)" }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MATH STORIES ── */}
      <section style={{ background: "#ffffff", padding: "5rem clamp(1rem,5vw,2.5rem)" }}>
        <div style={{ marginBottom: "3rem", maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "0.75rem" }}>Math Involves</p>
          <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)", fontWeight: 400, color: "#111", lineHeight: 1.2 }}>Major space topics, explained through equations and measurable motion.</h2>
        </div>
        <div style={{ maxWidth: "1200px", display: "flex", flexDirection: "column" }}>
          {mathStories.map((story, i) => (
            <article
              key={story.tag}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 400px), 1fr))",
                gap: "clamp(1.5rem,4vw,3rem)",
                alignItems: "center",
                padding: "3.5rem 0",
                borderTop: "1px solid rgba(0,0,0,0.1)",
                borderBottom: i === mathStories.length - 1 ? "1px solid rgba(0,0,0,0.1)" : "none",
              }}
            >
              {i % 2 !== 0 && (
                <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                  <img src={story.image} alt={story.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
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
                <div>
                  <button style={{ padding: "0.75rem 1.75rem", background: "transparent", color: "#111", border: "1px solid rgba(0,0,0,0.2)", borderRadius: "2px", fontSize: "0.65rem", letterSpacing: "0.22em", textTransform: "uppercase", cursor: "pointer", marginTop: "0.5rem" }}>{story.button}</button>
                </div>
              </div>
              {i % 2 === 0 && (
                <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                  <img src={story.image} alt={story.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* ── REFERENCE FORMULA GRID ── */}
      <section style={{ background: "#0e1220", padding: "4rem clamp(1rem,5vw,2.5rem)", borderTop: "1px solid rgba(200,169,110,0.12)", borderBottom: "1px solid rgba(200,169,110,0.12)" }}>
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "0.75rem" }}>Reference Formulas</p>
          <h2 style={{ fontSize: "clamp(1.4rem,2.5vw,2rem)", fontWeight: 400, color: "#f0ece4", lineHeight: 1.25, marginBottom: "2.5rem", maxWidth: "640px" }}>Essential equations every space engineer and mission planner reaches for.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))", gap: "1px", border: "1px solid rgba(200,169,110,0.1)" }}>
            {extraFormulas.map((f) => (
              <div key={f.label} style={{ padding: "1.75rem 1.5rem", background: "rgba(255,255,255,0.02)", borderRight: "1px solid rgba(200,169,110,0.08)", borderBottom: "1px solid rgba(200,169,110,0.08)" }}>
                <p style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(200,169,110,0.65)", marginBottom: "0.85rem" }}>{f.label}</p>
                <BlockFormula tex={f.tex} color="#f0ece4" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHYSICS ── */}
      <section style={{ background: "#080b14", padding: "5rem clamp(1rem,5vw,2.5rem)" }}>
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "1rem" }}>Physics Involved</p>
          <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.6rem)", fontWeight: 400, color: "#f0ece4", lineHeight: 1.25, marginBottom: "3rem", maxWidth: "640px" }}>The physical laws that turn mathematics into real launch, flight, heat, and motion.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: "1px", border: "1px solid rgba(200,169,110,0.12)" }}>
            {physicsTopics.map((topic) => (
              <div key={topic.title} style={{ padding: "2rem 1.75rem", background: "rgba(255,255,255,0.02)", borderRight: "1px solid rgba(200,169,110,0.1)", borderBottom: "1px solid rgba(200,169,110,0.1)" }}>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 400, color: "#f0ece4", marginBottom: "0.75rem", lineHeight: 1.3 }}>{topic.title}</h3>
                <div style={{ padding: "0.75rem 1rem", background: "rgba(200,169,110,0.06)", borderLeft: "2px solid rgba(200,169,110,0.5)", marginBottom: "1rem" }}>
                  <BlockFormula tex={topic.tex} color="#c8a96e" />
                </div>
                <p style={{ fontSize: "0.86rem", lineHeight: 1.8, color: "rgba(240,236,228,0.54)" }}>{topic.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BIOLOGY ── */}
      <section style={{ background: "#f5f0e8", padding: "5rem clamp(1rem,5vw,2.5rem)" }}>
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "1rem" }}>Biology Involved</p>
          <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.6rem)", fontWeight: 400, color: "#1a1208", marginBottom: "3rem", lineHeight: 1.2, maxWidth: "640px" }}>Human biology becomes measurable the moment life enters microgravity and radiation.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: "1.5rem" }}>
            {biologyTopics.map((topic) => (
              <div key={topic.title} style={{ padding: "2rem 1.75rem", background: "#ffffff", border: "1px solid rgba(26,18,8,0.08)" }}>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 400, color: "#1a1208", marginBottom: "0.75rem", lineHeight: 1.3 }}>{topic.title}</h3>
                <div style={{ padding: "0.75rem 1rem", background: "rgba(141,110,53,0.05)", borderLeft: "2px solid rgba(141,110,53,0.5)", marginBottom: "1rem" }}>
                  <BlockFormula tex={topic.tex} color="#6b4f1a" />
                </div>
                <p style={{ fontSize: "0.88rem", lineHeight: 1.85, color: "rgba(26,18,8,0.65)" }}>{topic.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}