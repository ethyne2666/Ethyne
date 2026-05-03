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
    <span style={{ color }} dangerouslySetInnerHTML={{ __html: html }} />
  );
}

// ─── Data ──────────────────────────────────────────────────────────────────

const heroImage =
  "https://i.natgeofe.com/n/f9954a0f-f88e-4ebe-b2c0-39d531a95afc/48384.jpg";

const theorySections = [
  {
    tag: "Dark Matter",
    title: "The invisible scaffolding that holds every galaxy and cosmic structure together.",
    summary:
      "Dark matter was first inferred in 1933 by Fritz Zwicky, who noticed that galaxies in the Coma Cluster were moving far too fast for the visible mass to hold them gravitationally. The evidence compounded over decades — most famously through Vera Rubin's galaxy rotation curves in the 1970s. Stars at the edges of galaxies orbit at nearly the same speed as stars near the center, whereas Newtonian gravity predicts they should slow down. The only explanation: a massive, invisible halo of matter surrounding every galaxy. Dark matter does not emit, absorb, or reflect light. It interacts with ordinary matter only through gravity. It constitutes approximately 27% of the total energy content of the universe — five times more than all ordinary (baryonic) matter. Without dark matter, galaxies could not have formed at all: the seeds of structure planted by inflation-era quantum fluctuations would have been washed out by radiation pressure long before the first stars ignited.",
    image: "https://cdn.mos.cms.futurecdn.net/7B9XvAj2dviA8oj9ed9SVm.jpg",
    formulas: [
      {
        label: "Expected Orbital Velocity (Keplerian, No Dark Matter)",
        tex: "v(r) = \\sqrt{\\frac{GM(r)}{r}} \\propto \\frac{1}{\\sqrt{r}} \\quad \\text{(should fall off)}",
      },
      {
        label: "Observed Flat Rotation Curve (Dark Matter Halo)",
        tex: "v(r) \\approx \\text{const} \\implies M(r) \\propto r",
      },
      {
        label: "Dark Matter Density Profile (NFW Profile)",
        tex: "\\rho_{\\text{DM}}(r) = \\frac{\\rho_0}{\\dfrac{r}{r_s}\\left(1 + \\dfrac{r}{r_s}\\right)^2}",
      },
    ],
  },
  {
    tag: "Evidence for Dark Matter",
    title: "Gravitational lensing, bullet clusters, and the cosmic web all demand its existence.",
    summary:
      "The Bullet Cluster is the most direct observational evidence for dark matter. It formed when two galaxy clusters collided — the hot gas (ordinary matter) slowed down and heated up by electromagnetic interactions, while the dark matter halos passed straight through each other, detected only by the gravitational lensing they imposed on background galaxies. The separation between the X-ray-bright gas and the gravitational mass center is a smoking gun. Gravitational lensing itself — predicted by general relativity — allows astronomers to map the distribution of all mass, visible or not, by observing how light from distant objects is bent. The resulting mass maps consistently show far more matter than can be accounted for by stars and gas. Cosmological simulations (like IllustrisTNG and the Millennium Simulation) that include dark matter reproduce the observed large-scale structure of the universe — the cosmic web of filaments, voids, and galaxy clusters — with remarkable fidelity. Simulations without dark matter fail catastrophically.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZt1UpGy7KRJC68VKIDXf-Y2tknxWiZcbZ9A&s",
    formulas: [
      {
        label: "Gravitational Lensing Deflection Angle",
        tex: "\\hat{\\alpha} = \\frac{4GM}{c^2 b}",
      },
      {
        label: "Einstein Radius (Strong Lensing)",
        tex: "\\theta_E = \\sqrt{\\frac{4GM}{c^2}\\cdot\\frac{D_{ls}}{D_l D_s}}",
      },
      {
        label: "Virial Theorem (Cluster Mass Estimation)",
        tex: "M = \\frac{5\\sigma_v^2 R}{G}",
      },
    ],
  },
  {
    tag: "Dark Energy",
    title: "The unknown force that is tearing the universe apart — and accelerating every second.",
    summary:
      "In 1998, two independent teams studying Type Ia supernovae — which serve as 'standard candles' of known luminosity — discovered that distant supernovae were dimmer than expected. The universe was not merely expanding; it was accelerating. Something was pushing space apart with increasing force. This 'something' is dark energy. In the standard ΛCDM cosmological model, dark energy is represented by the cosmological constant Λ, originally introduced by Einstein and then abandoned after Hubble's discovery. Mathematically, Λ acts as a uniform energy density filling all of space — unlike matter, it does not dilute as the universe expands. Dark energy constitutes approximately 68% of the total energy-matter content of the universe. Its defining property is negative pressure: while matter and radiation slow the expansion of the universe through gravity, dark energy acts as a repulsive force on cosmological scales, overcoming gravity when the universe becomes large enough for it to dominate.",
    image: "https://i.natgeofe.com/n/f9954a0f-f88e-4ebe-b2c0-39d531a95afc/48384.jpg",
    formulas: [
      {
        label: "Dark Energy Equation of State",
        tex: "p_\\Lambda = -\\rho_\\Lambda c^2 \\quad (w = -1)",
      },
      {
        label: "Cosmological Constant Energy Density",
        tex: "\\rho_\\Lambda = \\frac{\\Lambda c^2}{8\\pi G} \\approx 6.9 \\times 10^{-27}\\,\\text{kg/m}^3",
      },
      {
        label: "Acceleration Equation with Dark Energy",
        tex: "\\frac{\\ddot{a}}{a} = -\\frac{4\\pi G}{3}\\left(\\rho + \\frac{3p}{c^2}\\right) + \\frac{\\Lambda c^2}{3}",
      },
    ],
  },
  {
    tag: "Composition of the Universe",
    title: "Ordinary matter is just 5% — the rest is invisible and still unexplained.",
    summary:
      "The universe we can see — every star, planet, nebula, galaxy, and atom — accounts for just 4.9% of the total energy content of the cosmos. Dark matter makes up 26.8%, and dark energy the remaining 68.3%. This composition is measured with extraordinary precision from the cosmic microwave background anisotropies observed by the Planck satellite. The density parameters Ω are dimensionless ratios of each component's density to the critical density — the exact density needed for a spatially flat universe. Their values sum to almost exactly 1, confirming the universe is flat to within observational precision of 0.5%. This flatness was predicted by inflation. The stunning implication: 95% of what exists in the universe has never been directly observed. Everything discovered by astronomy since Galileo describes only the thin luminous fraction of reality.",
    image: "https://www.drishtiias.com/images/uploads/1632728530_image6.png",
    formulas: [
      {
        label: "Density Parameter Definition",
        tex: "\\Omega_i = \\frac{\\rho_i}{\\rho_c}, \\quad \\rho_c = \\frac{3H^2}{8\\pi G}",
      },
      {
        label: "Cosmic Energy Budget (Planck 2018)",
        tex: "\\Omega_\\Lambda + \\Omega_{\\text{DM}} + \\Omega_b \\approx 0.683 + 0.268 + 0.049 \\approx 1",
      },
      {
        label: "Hubble Parameter in ΛCDM",
        tex: "H(z) = H_0\\sqrt{\\Omega_m(1+z)^3 + \\Omega_r(1+z)^4 + \\Omega_\\Lambda}",
      },
    ],
  },
];

const keyFormulas = [
  {
    label: "Friedmann Equation (Full)",
    tex: "H^2 = \\frac{8\\pi G}{3}\\rho - \\frac{kc^2}{a^2} + \\frac{\\Lambda c^2}{3}",
  },
  {
    label: "Critical Density",
    tex: "\\rho_c = \\frac{3H_0^2}{8\\pi G} \\approx 9.47 \\times 10^{-27}\\,\\text{kg/m}^3",
  },
  {
    label: "NFW Dark Matter Halo Mass",
    tex: "M(r) = 4\\pi\\rho_0 r_s^3\\left[\\ln\\!\\left(\\frac{r_s + r}{r_s}\\right) - \\frac{r}{r_s + r}\\right]",
  },
  {
    label: "Weak Lensing Convergence",
    tex: "\\kappa = \\frac{\\Sigma}{\\Sigma_{\\text{cr}}}, \\quad \\Sigma_{\\text{cr}} = \\frac{c^2}{4\\pi G}\\frac{D_s}{D_l D_{ls}}",
  },
  {
    label: "Dark Energy w(z) Parameterisation (CPL)",
    tex: "w(z) = w_0 + w_a\\frac{z}{1+z}",
  },
  {
    label: "Luminosity Distance (Standard Candle)",
    tex: "d_L = (1+z)\\int_0^z \\frac{c\\,dz'}{H(z')}",
  },
];

const physicsTopics = [
  {
    title: "WIMP Dark Matter Candidates",
    tex: "\\sigma_{\\text{WIMP}} \\sim 10^{-47}\\,\\text{m}^2",
    text: "Weakly Interacting Massive Particles (WIMPs) are the leading dark matter candidate. With masses in the range 10 GeV–10 TeV and interaction cross-sections near the weak scale, WIMPs are predicted naturally by supersymmetric extensions of the Standard Model. Direct detection experiments like LUX-ZEPLIN and XENONnT search for the tiny nuclear recoil a WIMP would produce when scattering off ordinary matter.",
  },
  {
    title: "Axion Dark Matter",
    tex: "m_a \\sim 10^{-5}\\,\\text{eV}/c^2",
    text: "Axions were originally proposed to solve the strong CP problem in quantum chromodynamics. Ultralight axions with masses around 10⁻⁵ eV would behave as a coherent quantum field rather than individual particles, forming 'fuzzy' dark matter halos with quantum pressure on galactic scales. Experiments like ADMX use resonant microwave cavities in strong magnetic fields to detect axion-photon conversion.",
  },
  {
    title: "Vacuum Energy & The Cosmological Constant Problem",
    tex: "\\rho_{\\text{vac}}^{\\text{theory}} \\sim 10^{113}\\,\\text{J/m}^3 \\quad \\text{vs} \\quad \\rho_\\Lambda^{\\text{obs}} \\sim 10^{-9}\\,\\text{J/m}^3",
    text: "Quantum field theory predicts that the vacuum of space carries enormous energy density from zero-point fluctuations. The theoretical prediction exceeds the observed value by 120 orders of magnitude — the worst prediction in all of physics. This cosmological constant problem remains completely unsolved and may require a fundamental revision of both quantum mechanics and general relativity.",
  },
  {
    title: "Quintessence — Dynamic Dark Energy",
    tex: "\\mathcal{L}_\\phi = \\frac{1}{2}\\partial_\\mu\\phi\\,\\partial^\\mu\\phi - V(\\phi)",
    text: "Quintessence models replace the fixed cosmological constant with a dynamical scalar field φ whose potential energy V(φ) evolves over cosmic time. Unlike Λ, quintessence predicts a dark energy equation of state w ≠ −1 that changes with redshift. Current observations from DESI (2024) show mild hints of w evolving with time, but statistical significance remains uncertain.",
  },
  {
    title: "Gravitino & Sterile Neutrino Dark Matter",
    tex: "m_{\\tilde{G}} \\gtrsim 1\\,\\text{keV}/c^2",
    text: "Gravitinos (the supersymmetric partner of the graviton) and sterile neutrinos are warm dark matter candidates — lighter than WIMPs, with free-streaming lengths that smooth out structure on small scales. Observations of the Lyman-alpha forest power spectrum place lower limits on their masses, constraining the fraction of dark matter they can constitute.",
  },
  {
    title: "Dark Energy Equation of State Constraints",
    tex: "w_0 = -1.03 \\pm 0.03 \\quad (\\text{Planck 2018})",
    text: "The most precise constraints on the dark energy equation of state parameter w come from combining CMB data with baryon acoustic oscillations and Type Ia supernovae. Current measurements are consistent with w = −1 (a pure cosmological constant), but the 2024 DESI results hint at a possible time-evolution, with w₀ ≈ −0.7 and wₐ ≈ −1, that could signal new physics.",
  },
];

const candidates = [
  { name: "WIMPs", type: "Cold Dark Matter", mass: "10 GeV – 10 TeV", status: "Not yet detected", color: "#c8a96e" },
  { name: "Axions", type: "Ultralight / Fuzzy DM", mass: "~10⁻⁵ eV", status: "Search ongoing (ADMX)", color: "#a07840" },
  { name: "Sterile Neutrinos", type: "Warm Dark Matter", mass: "keV scale", status: "Constrained by X-ray", color: "#8d6e35" },
  { name: "Primordial Black Holes", type: "Compact Objects", mass: "10⁻¹⁷ – 10² M☉", status: "Partially constrained", color: "#7a5c28" },
  { name: "Gravitinos", type: "SUSY Particles", mass: "≥ 1 keV", status: "Model-dependent", color: "#6b5520" },
  { name: "Cosmological Constant Λ", type: "Dark Energy", mass: "— (field energy)", status: "Best fit to all data", color: "#c8a96e" },
  { name: "Quintessence", type: "Scalar Field", mass: "~10⁻³³ eV", status: "Mild DESI 2024 hints", color: "#a07840" },
  { name: "Phantom Energy", type: "w < −1 Field", mass: "—", status: "Not ruled out", color: "#8d6e35" },
];

// ─── Component ─────────────────────────────────────────────────────────────
export default function DarkMatterDarkEnergy() {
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
        <img
          src={heroImage}
          alt="Dark Energy and Dark Matter"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            opacity: 0.4,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, #020408 32%, rgba(2,4,8,0.55) 65%, rgba(2,4,8,0.1) 100%)",
          }}
        />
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
            Dark Matter &<br />Dark Energy
          </h1>
          <p
            style={{
              fontSize: "clamp(1rem,1.8vw,1.25rem)",
              color: "rgba(240,236,228,0.65)",
              lineHeight: 1.8,
              maxWidth: "660px",
              marginBottom: "2.5rem",
            }}
          >
            95% of the universe is made of things we have never directly detected.
            Dark matter holds galaxies together. Dark energy is tearing the universe apart.
            Neither has ever been seen — yet both are among the most precisely measured
            phenomena in all of science.
          </p>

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
              ["68.3%", "Dark Energy"],
              ["26.8%", "Dark Matter"],
              ["4.9%", "Ordinary Matter"],
              ["120 OOM", "Vacuum Energy Discrepancy"],
            ].map(([num, label]) => (
              <div key={label}>
                <p style={{ fontSize: "1.6rem", color: "#c8a96e", lineHeight: 1, marginBottom: "0.4rem" }}>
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

      {/* ── INTRO ── */}
      <section style={{ background: "#ffffff", padding: "5rem clamp(1.25rem,6vw,5rem)" }}>
        <div style={{ maxWidth: "820px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "1rem" }}>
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
            We have mapped the invisible in extraordinary detail — without ever touching it.
          </h2>
          <p style={{ fontSize: "1rem", lineHeight: 1.9, color: "rgba(0,0,0,0.65)", marginBottom: "1.25rem" }}>
            Dark matter and dark energy are not speculative hypotheses. They are the most
            economical explanations for a vast body of independent observations — galaxy
            rotation curves, gravitational lensing, large-scale structure, the CMB power
            spectrum, and the accelerating expansion of the universe. The density parameter{" "}
            <InlineFormula tex="\\Omega" color="#6b4f1a" /> for each component is measured
            to better than 1% precision from the Planck satellite's observations of the
            cosmic microwave background.
          </p>
          <p style={{ fontSize: "1rem", lineHeight: 1.9, color: "rgba(0,0,0,0.65)" }}>
            What we do not know is <em>what</em> dark matter is made of, or <em>why</em>{" "}
            dark energy has the value it does. These are arguably the two greatest open
            questions in fundamental physics today. The answer to either would constitute
            one of the most profound scientific discoveries in human history.
          </p>
        </div>
      </section>

      {/* ── THEORY SECTIONS ── */}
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
              {i % 2 !== 0 && (
                <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                  <img
                    src={section.image}
                    alt={section.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
              )}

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

      {/* ── CANDIDATES TABLE ── */}
      <section
        style={{
          background: "#0e1220",
          padding: "5rem clamp(1.25rem,6vw,5rem)",
          borderTop: "1px solid rgba(200,169,110,0.12)",
        }}
      >
        <div style={{ maxWidth: "1000px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "0.75rem" }}>
            Candidates & Models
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
            Every proposed dark matter particle and dark energy model — and where each stands.
          </h2>

          {/* Table */}
          <div style={{ border: "1px solid rgba(200,169,110,0.15)", borderRadius: "4px", overflow: "hidden" }}>
            {/* Header */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.5fr 1.5fr 1fr 1.5fr",
                padding: "0.9rem 1.5rem",
                background: "rgba(200,169,110,0.08)",
                borderBottom: "1px solid rgba(200,169,110,0.15)",
                gap: "1rem",
              }}
            >
              {["Candidate", "Type", "Mass Scale", "Detection Status"].map((h) => (
                <p key={h} style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(200,169,110,0.65)", margin: 0 }}>
                  {h}
                </p>
              ))}
            </div>
            {/* Rows */}
            {candidates.map((c, i) => (
              <div
                key={c.name}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.5fr 1.5fr 1fr 1.5fr",
                  padding: "1rem 1.5rem",
                  gap: "1rem",
                  background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
                  borderBottom: i < candidates.length - 1 ? "1px solid rgba(200,169,110,0.07)" : "none",
                  alignItems: "center",
                }}
              >
                <p style={{ fontSize: "0.9rem", color: "#f0ece4", margin: 0, fontFamily: "'Georgia', serif" }}>{c.name}</p>
                <p style={{ fontSize: "0.78rem", color: "rgba(240,236,228,0.5)", margin: 0 }}>{c.type}</p>
                <p style={{ fontSize: "0.78rem", color: "rgba(240,236,228,0.5)", margin: 0, fontFamily: "'Courier New', monospace" }}>{c.mass}</p>
                <p style={{ fontSize: "0.78rem", color: c.color, margin: 0 }}>{c.status}</p>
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
            The equations behind dark matter halos, gravitational lensing, and dark energy dynamics.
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
            From WIMPs to quintessence — the physical theories that try to name the invisible.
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

      {/* ── OPEN QUESTIONS ── */}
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
            The deepest unsolved problems in physics both live here.
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: "1.5rem" }}>
            {[
              {
                q: "What is dark matter made of?",
                ans: "After decades of searches at the LHC, underground detectors, and space telescopes, no dark matter particle has been directly detected. WIMPs — once the leading candidate — are increasingly constrained. The true identity of dark matter remains completely unknown.",
              },
              {
                q: "Why does dark energy have the value it does?",
                ans: "Quantum field theory predicts a vacuum energy density 10¹²⁰ times larger than observed. No known symmetry or cancellation mechanism explains why the cosmological constant is so small but non-zero. This is called the cosmological constant problem — possibly the most severe fine-tuning problem in physics.",
              },
              {
                q: "Is dark energy truly constant?",
                ans: "If w ≠ −1 or if w evolves with time, dark energy is dynamic — a quintessence field rather than a fixed constant. DESI 2024 baryon acoustic oscillation measurements hint at a time-evolving equation of state, but at ~2–3σ significance, which is suggestive but not conclusive.",
              },
              {
                q: "Will dark energy cause a Big Rip?",
                ans: "If w < −1 (phantom energy), the dark energy density increases over time, eventually tearing apart galaxy clusters, then solar systems, then planets, then atoms. This scenario — the Big Rip — is not ruled out but is disfavoured by current data, which prefer w ≈ −1.",
              },
              {
                q: "Could MOND replace dark matter?",
                ans: "Modified Newtonian Dynamics (MOND) explains galaxy rotation curves without dark matter by modifying gravity at low accelerations. However, it fails to explain the Bullet Cluster, CMB anisotropies, and large-scale structure without additional dark matter-like components. Relativistic extensions like TeVeS face similar difficulties.",
              },
              {
                q: "Is dark matter self-interacting?",
                ans: "Self-Interacting Dark Matter (SIDM) models predict cored (rather than cusped) density profiles in dwarf galaxies, potentially resolving the 'core-cusp problem' seen in N-body simulations. Observations of dark matter halo shapes in galaxy clusters place upper limits on the self-interaction cross-section around σ/m < 1 cm²/g.",
              },
            ].map((item) => (
              <div
                key={item.q}
                style={{ padding: "2rem 1.75rem", background: "#ffffff", border: "1px solid rgba(26,18,8,0.08)" }}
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
        }}
      >
        <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "1rem" }}>
          Theories — Continue Reading
        </p>
        <h2 style={{ fontSize: "clamp(1.5rem,3vw,2.4rem)", fontWeight: 400, color: "#f0ece4", lineHeight: 1.2, maxWidth: "600px", marginBottom: "2rem" }}>
          Explore more theories that define our understanding of the cosmos.
        </h2>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <a
            href="/theories/string-theory"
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
            String Theory & Multiverse →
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
          <a
            href="/theories/big-bang"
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
            ← The Big Bang Theory
          </a>
        </div>
      </section>

    </div>
  );
}