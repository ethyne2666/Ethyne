import { useState } from "react";
import { Link } from "react-router-dom";

// ── Gallery images — place these in /public/voyager/
// img1.jpg → screenshot 1 (children with globe, runners, fishing boat, hut)
// img2.jpg → screenshot 2 (circle, UN building, math, house, island, men, Earth atmosphere, supermarket)
// img3.jpg → screenshot 3 (animals/humans sketch, solar system diagram, world map, human sizes, eating, mother+child, anatomy, fetus)
// img4.jpg → screenshot 4 (sperm+egg, DNA, nucleotides, atoms, Earth, Mars, Moon surface, spectrum)
// img5.jpg → screenshot 5 (planetary data, orbital diagrams, binary math, pulsar map, violin+music, rocket launch, spacewalk, Newton's system)

const galleryImages = [
  {
    src: "/voyager/img1.jpg",
    label: "Life on Earth",
    description:
      "Children studying a globe, Olympic runners, a fishing boat hauling nets, and a traditional village — snapshots of human civilisation selected to represent peaceful life on our planet.",
  },
  {
    src: "/voyager/img2.jpg",
    label: "Our World",
    description:
      "A perfect circle (mathematical concept), the UN Headquarters in New York, Frank Drake's unit definitions diagram, a suburban house, a tropical island, indigenous peoples, Earth's atmosphere composition, and a supermarket — the diversity of human society.",
  },
  {
    src: "/voyager/img3.jpg",
    label: "Life & Biology",
    description:
      "Sketches of Earth's vertebrates (bird, wolf, fish), the solar system's physical parameters, continental drift over 4.5 billion years, a human family by age and weight, a man eating, a mother nursing a child, human anatomy in silhouette, and fetal development.",
  },
  {
    src: "/voyager/img4.jpg",
    label: "DNA & Science",
    description:
      "Fertilisation (sperm and egg, scale 1/150 cm), the DNA double helix at 34 Å, nucleotide base sequences for A and G, atomic structure diagrams, Earth from space (12,756 km), Mars (6,787 km), the cratered Moon surface, and the visible light spectrum.",
  },
  {
    src: "/voyager/img5.jpg",
    label: "Mathematics & Space",
    description:
      "Planetary orbital data tables, diagrams of solar system orbits, binary arithmetic and mathematical notation, the pulsar map used to locate the Sun, a violin with sheet music, the Titan-Centaur rocket launch carrying Voyager, an astronaut on a spacewalk, and Newton's diagram of orbital mechanics.",
  },
];

const recordFacts = [
  { value: "115", label: "Images encoded" },
  { value: "55", label: "Languages spoken" },
  { value: "27", label: "Musical pieces" },
  { value: "12″", label: "Gold-plated copper disc" },
  { value: "1977", label: "Year launched" },
  { value: "24B km", label: "Distance from Earth today" },
];

const trackList = [
  { track: "01", title: "Greetings in 55 Languages", note: "From Sumerian to Wu Chinese" },
  { track: "02", title: "Sounds of Earth", note: "Surf, wind, thunder, birds, whales, trains" },
  { track: "03", title: "Brandenburg Concerto No. 2", note: "J.S. Bach — first movement" },
  { track: "04", title: "Jaat Kahan Ho", note: "Surshri Kesar Bai Kerkar — India" },
  { track: "05", title: "Senegal Percussion", note: "Master Drummers of Dagbon" },
  { track: "06", title: "Flowing Streams", note: "Guan Pinghu — China (guqin)" },
  { track: "07", title: "Chakrulo", note: "Georgian S.S.R. choir" },
  { track: "08", title: "Partita No. 3 for Violin", note: "J.S. Bach — gavotte & rondeau" },
  { track: "09", title: "Johnny B. Goode", note: "Chuck Berry — rock and roll" },
  { track: "10", title: "String Quartet No. 13", note: "Beethoven — Cavatina, Op. 130" },
  { track: "11", title: "The Fairie Round", note: "Anthony Holborne — Renaissance" },
  { track: "12", title: "Melancholy Blues", note: "Louis Armstrong & His Hot Seven" },
  { track: "13", title: "Stravinsky: The Rite of Spring", note: "Sacrificial Dance" },
  { track: "14", title: "The Well-Tempered Clavier", note: "Bach — Prelude & Fugue No. 1" },
  { track: "15", title: "Fifth Symphony", note: "Beethoven — first movement" },
];

const greetings = [
  { lang: "Sumerian (Akkadian)", text: "May all be well" },
  { lang: "Hindi", text: "Greetings from the inhabitants of this world" },
  { lang: "Urdu", text: "Peace be upon you" },
  { lang: "Arabic", text: "Greetings to our friends in the stars" },
  { lang: "French", text: "We hope one day to meet you" },
  { lang: "Chinese (Amoy)", text: "Friends of space, how are you all?" },
  { lang: "English", text: "Hello from the children of planet Earth" },
  { lang: "Russian", text: "We are sending you a big kiss from the Earth" },
  { lang: "Latin", text: "Greetings to you, whoever you are" },
  { lang: "Japanese", text: "How are you?" },
];

// ── Hover-info image card
function GalleryCard({ img, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{
        position: "relative",
        aspectRatio: "1 / 1",
        overflow: "hidden",
        cursor: "default",
        border: "1px solid rgba(200,169,110,0.12)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={img.src}
        alt={img.label}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          transition: "transform 0.4s ease, filter 0.4s ease",
          transform: hovered ? "scale(1.04)" : "scale(1)",
          filter: hovered ? "brightness(0.35)" : "brightness(0.85)",
        }}
      />
      {/* Index badge */}
      <div
        style={{
          position: "absolute",
          top: "0.75rem",
          left: "0.75rem",
          fontSize: "0.58rem",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "#c8a96e",
          fontFamily: "'Courier New', monospace",
          opacity: hovered ? 0 : 1,
          transition: "opacity 0.25s",
        }}
      >
        {String(index + 1).padStart(2, "0")}
      </div>
      {/* Hover info overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "1.5rem 1.25rem",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s ease",
          pointerEvents: "none",
        }}
      >
        <p
          style={{
            fontSize: "0.62rem",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#c8a96e",
            marginBottom: "0.5rem",
          }}
        >
          {img.label}
        </p>
        <p
          style={{
            fontSize: "0.82rem",
            lineHeight: 1.7,
            color: "rgba(240,236,228,0.88)",
            fontFamily: "'Georgia', serif",
          }}
        >
          {img.description}
        </p>
      </div>
    </div>
  );
}

// ── Main component
export default function VoyagerGoldenRecord() {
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
          src="https://science.nasa.gov/wp-content/uploads/2017/12/voyager.png?w=1536"
          alt="Voyager spacecraft"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 30%",
            opacity: 0.42,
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
            maxWidth: "920px",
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
            Featured — NASA / JPL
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
            The Voyager<br />Golden Record
          </h1>
          <p
            style={{
              fontSize: "clamp(1rem,1.8vw,1.25rem)",
              color: "rgba(240,236,228,0.65)",
              lineHeight: 1.8,
              maxWidth: "680px",
              marginBottom: "2.5rem",
            }}
          >
            In 1977, humanity sent two spacecraft beyond the solar system — each carrying a
            gold-plated copper disc. It holds 115 images, 55 spoken greetings, 27 pieces of
            music, and the sounds of Earth. A message in a bottle thrown into the cosmic ocean,
            addressed to whoever might find it.
          </p>

          {/* Stats */}
          <div
            style={{
              display: "flex",
              gap: "clamp(1.5rem,4vw,3.5rem)",
              flexWrap: "wrap",
              borderTop: "1px solid rgba(200,169,110,0.22)",
              paddingTop: "1.8rem",
            }}
          >
            {recordFacts.map(({ value, label }) => (
              <div key={label}>
                <p style={{ fontSize: "1.6rem", color: "#c8a96e", lineHeight: 1, marginBottom: "0.4rem" }}>
                  {value}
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
            The Message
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
            A time capsule designed not for the future of Earth, but for an unknown civilisation
            billions of years from now.
          </h2>
          <p style={{ fontSize: "1rem", lineHeight: 1.9, color: "rgba(0,0,0,0.65)", marginBottom: "1.25rem" }}>
            The Golden Record was conceived by a committee chaired by Carl Sagan. Its contents
            were selected to give any finder — whether extraterrestrial or a far-future human —
            a coherent portrait of life on Earth in the late 20th century. The disc itself is
            gold-plated copper, designed to survive over one billion years in the vacuum of
            interstellar space. Its cover is engraved with a stylus and instructions in binary,
            enough for any sufficiently advanced civilisation to decode the images and audio.
          </p>
          <p style={{ fontSize: "1rem", lineHeight: 1.9, color: "rgba(0,0,0,0.65)", marginBottom: "1.25rem" }}>
            Voyager 1 is now the most distant human-made object in existence — over 24 billion
            kilometres from Earth, in true interstellar space beyond the heliopause. It will
            not approach another star system for 40,000 years. The record it carries may
            outlast every structure humanity has ever built.
          </p>
          <p style={{ fontSize: "1rem", lineHeight: 1.9, color: "rgba(0,0,0,0.65)" }}>
            Carl Sagan described the project: <em>"The spacecraft will be encountered and the
            record will be played only if there are advanced spacefaring civilisations in
            interstellar space. But the launching of this bottle into the cosmic ocean says
            something very hopeful about life on this planet."</em>
          </p>
        </div>
      </section>

      {/* ── IMAGE GALLERY — hover for info ── */}
      <section
        style={{
          background: "#0e1220",
          padding: "5rem clamp(1.25rem,6vw,5rem)",
          borderTop: "1px solid rgba(200,169,110,0.12)",
        }}
      >
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "0.75rem" }}>
            Images on the Record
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
            115 images encoded in analogue video — hover each panel to read what was chosen and why.
          </h2>
          <p style={{ fontSize: "0.85rem", color: "rgba(240,236,228,0.35)", marginBottom: "2.5rem", letterSpacing: "0.04em" }}>
            The images cover mathematics, biology, anatomy, human life, Earth's geography, and the solar system.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
              gap: "1px",
              border: "1px solid rgba(200,169,110,0.1)",
            }}
          >
            {galleryImages.map((img, i) => (
              <GalleryCard key={img.label} img={img} index={i} />
            ))}
          </div>

          <p style={{ marginTop: "1.25rem", fontSize: "0.7rem", color: "rgba(200,169,110,0.35)", letterSpacing: "0.12em" }}>
            Images sourced from NASA's Golden Record image gallery — science.nasa.gov/gallery/images-on-the-golden-record
          </p>
        </div>
      </section>

      {/* ── WHAT'S ON IT — two-column alternating ── */}
      <section style={{ background: "#ffffff", padding: "5rem clamp(1.25rem,6vw,5rem)" }}>
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "1rem" }}>
            Contents
          </p>
          <h2
            style={{
              fontSize: "clamp(1.5rem,2.8vw,2.2rem)",
              fontWeight: 400,
              color: "#111",
              lineHeight: 1.3,
              marginBottom: "3rem",
            }}
          >
            What exactly did humanity decide to say about itself?
          </h2>

          {/* Section 1 — Sounds of Earth */}
          <article
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 420px), 1fr))",
              gap: "clamp(1.5rem,4vw,3rem)",
              alignItems: "start",
              padding: "3rem 0",
              borderTop: "1px solid rgba(0,0,0,0.1)",
            }}
          >
            <div>
              <p style={{ fontSize: "0.62rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "0.75rem" }}>
                Sounds of Earth
              </p>
              <h3 style={{ fontSize: "clamp(1.25rem,2.5vw,1.8rem)", fontWeight: 400, color: "#111", lineHeight: 1.25, marginBottom: "1rem" }}>
                Wind. Rain. Surf. Whales. A heartbeat. A mother's first words to her newborn.
              </h3>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.85, color: "rgba(0,0,0,0.62)" }}>
                The record opens with natural sounds of Earth — chosen to represent the acoustic
                landscape of our planet before human civilisation. These include surf and breaking
                waves, wind and rain, thunder, the calls of birds (including a hyena and an
                elephant), the songs of humpback whales, a human heartbeat, laughter, and a
                mother speaking to her baby. Then come sounds of human making: fire being lit,
                a tame dog, a horse and cart, a train, a truck, a tractor, a ship, a jet aircraft,
                and a rocket launch. Each sound was chosen to be unmistakably biological or
                mechanical — a vocabulary any civilisation with enough physics might decode.
              </p>
            </div>
            <div
              style={{
                padding: "2rem",
                background: "rgba(0,0,0,0.03)",
                borderLeft: "2px solid rgba(141,110,53,0.6)",
              }}
            >
              <p style={{ fontSize: "0.6rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "1rem" }}>
                Natural Sounds Included
              </p>
              {[
                "Surf, wind, thunder, rain",
                "Mud pots (volcanic bubbling)",
                "Cricket, frog, birds",
                "Hyena and elephant",
                "Humpback whale song",
                "Human heartbeat and laughter",
                "Footsteps, heartbeat, laughter",
                "Mother and newborn child",
                "Fire, speech, tools",
                "Rocket launch",
              ].map((s) => (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem 0", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                  <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#c8a96e", flexShrink: 0 }} />
                  <p style={{ fontSize: "0.86rem", color: "rgba(0,0,0,0.65)", margin: 0 }}>{s}</p>
                </div>
              ))}
            </div>
          </article>

          {/* Section 2 — Music */}
          <article
            style={{
              padding: "3rem 0",
              borderTop: "1px solid rgba(0,0,0,0.1)",
            }}
          >
            <div style={{ marginBottom: "2rem" }}>
              <p style={{ fontSize: "0.62rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "0.75rem" }}>
                Musical Selection
              </p>
              <h3 style={{ fontSize: "clamp(1.25rem,2.5vw,1.8rem)", fontWeight: 400, color: "#111", lineHeight: 1.25, marginBottom: "1rem", maxWidth: "680px" }}>
                27 pieces from every continent — Bach to Blind Willie Johnson, Beethoven to Zaire percussion.
              </h3>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.85, color: "rgba(0,0,0,0.62)", maxWidth: "760px" }}>
                The music was curated to span cultures and centuries. Western classical sits alongside
                Georgian polyphonic singing, Azerbaijani bagpipes, a Peruvian wedding song, a
                Melanesian panpipe ensemble, Indian classical ragas, and the blues. Carl Sagan
                wanted any listener to hear the emotional range of human expression. The committee
                debated for months. Louis Armstrong's "Melancholy Blues" was included. "Johnny B. Goode"
                was controversial — some felt rock and roll was too juvenile for an interstellar message.
                Sagan's response: "There are children on Earth too."
              </p>
            </div>

            {/* Track list */}
            <div style={{ border: "1px solid rgba(0,0,0,0.08)", overflow: "hidden" }}>
              {/* Header */}
              <div style={{ display: "grid", gridTemplateColumns: "40px 1fr 1fr", padding: "0.75rem 1.25rem", background: "rgba(0,0,0,0.04)", borderBottom: "1px solid rgba(0,0,0,0.08)", gap: "1rem" }}>
                {["#", "Title", "Note"].map((h) => (
                  <p key={h} style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(0,0,0,0.4)", margin: 0 }}>{h}</p>
                ))}
              </div>
              {trackList.map((t, i) => (
                <div
                  key={t.track}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "40px 1fr 1fr",
                    padding: "0.85rem 1.25rem",
                    gap: "1rem",
                    background: i % 2 === 0 ? "transparent" : "rgba(0,0,0,0.02)",
                    borderBottom: i < trackList.length - 1 ? "1px solid rgba(0,0,0,0.05)" : "none",
                    alignItems: "center",
                  }}
                >
                  <p style={{ fontSize: "0.68rem", color: "rgba(141,110,53,0.8)", fontFamily: "'Courier New', monospace", margin: 0 }}>{t.track}</p>
                  <p style={{ fontSize: "0.9rem", color: "#1a1208", margin: 0 }}>{t.title}</p>
                  <p style={{ fontSize: "0.8rem", color: "rgba(0,0,0,0.45)", margin: 0 }}>{t.note}</p>
                </div>
              ))}
            </div>
          </article>

          {/* Section 3 — Greetings */}
          <article
            style={{
              padding: "3rem 0",
              borderTop: "1px solid rgba(0,0,0,0.1)",
            }}
          >
            <p style={{ fontSize: "0.62rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "0.75rem" }}>
              Spoken Greetings
            </p>
            <h3 style={{ fontSize: "clamp(1.25rem,2.5vw,1.8rem)", fontWeight: 400, color: "#111", lineHeight: 1.25, marginBottom: "1rem", maxWidth: "680px" }}>
              55 languages. Every greeting different. Every one of them reaching toward the same idea.
            </h3>
            <p style={{ fontSize: "0.95rem", lineHeight: 1.85, color: "rgba(0,0,0,0.62)", maxWidth: "760px", marginBottom: "2rem" }}>
              Volunteers — many of them researchers at Cornell University — recorded greetings
              in 55 human languages, from ancient Sumerian and Akkadian to modern Wu Chinese.
              UN Secretary-General Kurt Waldheim contributed a formal address on behalf of the
              people of Earth. US President Jimmy Carter's written message was also included.
              Each greeting is unique — not a translation of a single phrase but an authentic
              expression of goodwill from that language's speakers.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))",
                gap: "1px",
                border: "1px solid rgba(0,0,0,0.08)",
              }}
            >
              {greetings.map((g, i) => (
                <div
                  key={g.lang}
                  style={{
                    padding: "1.25rem 1.5rem",
                    background: i % 2 === 0 ? "transparent" : "rgba(0,0,0,0.02)",
                    borderRight: "1px solid rgba(0,0,0,0.06)",
                    borderBottom: "1px solid rgba(0,0,0,0.06)",
                  }}
                >
                  <p style={{ fontSize: "0.6rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "0.5rem" }}>
                    {g.lang}
                  </p>
                  <p style={{ fontSize: "0.88rem", color: "rgba(0,0,0,0.7)", lineHeight: 1.6, fontStyle: "italic" }}>
                    "{g.text}"
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* ── THE RECORD COVER EXPLAINED ── */}
      <section
        style={{
          background: "#0e1220",
          padding: "5rem clamp(1.25rem,6vw,5rem)",
          borderTop: "1px solid rgba(200,169,110,0.12)",
        }}
      >
        <div style={{ maxWidth: "1200px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "0.75rem" }}>
            How To Play It
          </p>
          <h2 style={{ fontSize: "clamp(1.4rem,2.5vw,2rem)", fontWeight: 400, color: "#f0ece4", lineHeight: 1.25, marginBottom: "0.75rem", maxWidth: "680px" }}>
            The cover is a self-contained instruction manual — in binary.
          </h2>
          <p style={{ fontSize: "0.9rem", color: "rgba(240,236,228,0.5)", lineHeight: 1.8, maxWidth: "740px", marginBottom: "3rem" }}>
            Frank Drake designed the record cover diagram so that any civilisation capable of
            recovering Voyager would be able to decode its contents without any prior knowledge
            of human language or technology. The instructions are engraved in the metal itself,
            using binary notation — the most universal mathematical language possible.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
              gap: "1px",
              border: "1px solid rgba(200,169,110,0.12)",
            }}
          >
            {[
              {
                num: "01",
                title: "The Stylus",
                desc: "A diagram of the record with a stylus in the correct playing position, rotating anti-clockwise. Binary numbers indicate the correct rotation speed: 3.6 seconds per revolution.",
              },
              {
                num: "02",
                title: "Video Signal",
                desc: "The correct video signal to reconstruct images is encoded. Each image is 512 vertical lines. The cover shows how to assemble these scan lines into a picture, including a reference circle to check aspect ratio.",
              },
              {
                num: "03",
                title: "Hydrogen as Unit",
                desc: "The fundamental transition of the hydrogen atom (0.7 nanoseconds) is used as the base time unit. Hydrogen is the most common element in the universe — any civilisation advanced enough to receive Voyager will know this frequency.",
              },
              {
                num: "04",
                title: "Pulsar Map",
                desc: "Fourteen pulsars are shown with their precise periods, allowing the Sun's location to be triangulated in the galaxy. This same map was on the Pioneer plaque (1972). It encodes our exact address in the Milky Way.",
              },
              {
                num: "05",
                title: "Solar System Diagram",
                desc: "A schematic of the solar system shows the trajectory of the Voyager spacecraft — third planet, launched outward. This confirms which civilisation sent the record and from which star system.",
              },
              {
                num: "06",
                title: "Playing Time",
                desc: "The total playing time (approximately 90 minutes of audio) is encoded in binary, using the hydrogen time unit. The binary digit '1' is represented by a long mark, '0' by a short mark.",
              },
            ].map((item) => (
              <div
                key={item.num}
                style={{
                  padding: "2rem 1.75rem",
                  background: "rgba(255,255,255,0.02)",
                  borderRight: "1px solid rgba(200,169,110,0.1)",
                  borderBottom: "1px solid rgba(200,169,110,0.1)",
                }}
              >
                <p style={{ fontSize: "0.6rem", letterSpacing: "0.22em", color: "#c8a96e", fontFamily: "'Courier New', monospace", marginBottom: "0.75rem" }}>
                  {item.num}
                </p>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 400, color: "#f0ece4", marginBottom: "0.75rem", lineHeight: 1.3 }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.86rem", lineHeight: 1.8, color: "rgba(240,236,228,0.5)" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHERE IS VOYAGER NOW ── */}
      <section style={{ background: "#080b14", padding: "5rem clamp(1.25rem,6vw,5rem)", borderTop: "1px solid rgba(200,169,110,0.12)" }}>
        <div style={{ maxWidth: "1000px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "0.75rem" }}>
            Where Is It Now
          </p>
          <h2 style={{ fontSize: "clamp(1.4rem,2.5vw,2rem)", fontWeight: 400, color: "#f0ece4", lineHeight: 1.25, marginBottom: "0.75rem", maxWidth: "680px" }}>
            Voyager 1 crossed the heliopause in 2012 — it is now in true interstellar space.
          </h2>
          <p style={{ fontSize: "0.9rem", color: "rgba(240,236,228,0.5)", lineHeight: 1.8, marginBottom: "3rem", maxWidth: "720px" }}>
            As of 2026, Voyager 1 is approximately 24.4 billion kilometres from Earth — over 163 AU.
            A radio signal travelling at the speed of light takes more than 22 hours to reach it.
            Its nuclear power source (RTGs) is still generating enough electricity to operate
            a few scientific instruments, though NASA expects it to fall silent sometime in the 2030s.
            Voyager 2, carrying an identical record, is approximately 20 billion kilometres away
            and is also in interstellar space.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "1px", border: "1px solid rgba(200,169,110,0.12)", borderRadius: "2px", overflow: "hidden" }}>
            {[
              ["Launch date", "September 5, 1977 (Voyager 1) — August 20, 1977 (Voyager 2)"],
              ["Heliopause crossing", "August 2012 (Voyager 1) — November 2018 (Voyager 2)"],
              ["Current distance", "~163 AU (Voyager 1) — ~136 AU (Voyager 2)"],
              ["Signal travel time", "~22 hours one-way (Voyager 1)"],
              ["Power remaining", "~4 watts usable — falling ~4 W/year"],
              ["Estimated silence", "Mid-2030s"],
              ["Nearest star approach", "AC+79 3888 in ~40,000 years (Voyager 1)"],
              ["Record lifespan", ">1 billion years in the vacuum of interstellar space"],
            ].map(([key, val], i) => (
              <div
                key={key}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 2fr",
                  padding: "1rem 1.5rem",
                  background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
                  borderBottom: "1px solid rgba(200,169,110,0.07)",
                  gap: "1.5rem",
                  alignItems: "center",
                }}
              >
                <p style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(200,169,110,0.6)", margin: 0 }}>{key}</p>
                <p style={{ fontSize: "0.9rem", color: "rgba(240,236,228,0.7)", margin: 0 }}>{val}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CARL SAGAN QUOTE ── */}
      <section
        style={{
          background: "#f5f0e8",
          padding: "6rem clamp(1.25rem,6vw,5rem)",
          borderTop: "1px solid rgba(141,110,53,0.15)",
        }}
      >
        <div style={{ maxWidth: "760px" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#8d6e35", marginBottom: "2rem" }}>
            Carl Sagan, 1977
          </p>
          <blockquote
            style={{
              fontSize: "clamp(1.2rem,2.5vw,1.9rem)",
              fontWeight: 400,
              color: "#1a1208",
              lineHeight: 1.55,
              fontStyle: "italic",
              borderLeft: "2px solid rgba(141,110,53,0.6)",
              paddingLeft: "2rem",
              margin: 0,
            }}
          >
            "The spacecraft will be encountered and the record will be played only if there are
            advanced spacefaring civilisations in interstellar space. But the launching of this
            bottle into the cosmic ocean says something very hopeful about life on this planet."
          </blockquote>
          <p style={{ marginTop: "2rem", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(26,18,8,0.4)" }}>
            Carl Sagan — Chair, Voyager Record Committee
          </p>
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
          Continue Exploring
        </p>
        <h2 style={{ fontSize: "clamp(1.5rem,3vw,2.4rem)", fontWeight: 400, color: "#f0ece4", lineHeight: 1.2, maxWidth: "600px", marginBottom: "2rem" }}>
          The cosmos is full of stories. Keep reading.
        </h2>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <a
            href="https://science.nasa.gov/mission/voyager/voyager-golden-record-overview/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "0.85rem 2rem",
              background: "#c8a96e",
              color: "#020408",
              borderRadius: "2px",
              fontSize: "0.68rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            Full NASA Record Overview ↗
          </a>
          <Link
            to="/theories/big-bang"
            style={{
              padding: "0.85rem 2rem",
              background: "transparent",
              color: "#f0ece4",
              border: "1px solid rgba(240,236,228,0.25)",
              borderRadius: "2px",
              fontSize: "0.68rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            The Big Bang Theory →
          </Link>
          <Link
            to="/theories/dark-matter-dark-energy"
            style={{
              padding: "0.85rem 2rem",
              background: "transparent",
              color: "#f0ece4",
              border: "1px solid rgba(240,236,228,0.25)",
              borderRadius: "2px",
              fontSize: "0.68rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            Dark Matter & Dark Energy →
          </Link>
        </div>
      </section>

    </div>
  );
}