const nasaLogo =
  "https://www.hatchwise.com/wp-content/uploads/2023/01/pasted-image-0-19.png";
const marsImage =
  "https://starwalk.space/gallery/images/mars-red-planet/1920x1080.jpg";
const moonImage =
  "https://images-assets.nasa.gov/image/art002e021110/art002e021110~large.jpg";
const venusImage =
  "https://i.extremetech.com/imagery/content-types/00Twutf2wBEKURxRiyjOgj0/hero-image.fit_lim.v1678673226.jpg";
const isroImage =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Indian_Space_Research_Organisation_Logo.svg/1280px-Indian_Space_Research_Organisation_Logo.svg.png";
const roscosmosImage =
  "https://www.crwflags.com/fotw/images/r/ru_cosmos.gif";
const healthImage =
  "https://ichef.bbci.co.uk/ace/standard/976/cpsprodpb/90E8/production/_87569073_c0232198-iss_astronaut_ultrasound_scan-spl.jpg";
const biologyImage =
  "https://science.nasa.gov/wp-content/uploads/2023/04/spinoff_florikan1_0-jpg.webp";

const curiosityQuestions = [
  "Why is space completely black?",
  "Can you smell outer space?",
  "Does sound exist in space?",
  "What happens to bones in zero gravity?",
  "How do rovers land on Mars?",
  "How do signals travel from Mars to Earth?",
  "Can humans get pregnant in space?",
  "Why does blood flow to the head in orbit?",
  "How cold is space exactly?",
  "What does space smell like to astronauts?",
  "How does the ISS get its oxygen?",
  "Why do astronauts float in space?",
  "How fast is the ISS moving?",
  "What happens to your spine in microgravity?",
];

const topStories = [
  {
    tag: "Moon Exploration",
    title: "How Humans Reached the Moon — and What We Left Behind",
    summary:
      "From Apollo 11 to Artemis, the story of lunar exploration spans decades of engineering, courage, and scientific curiosity. Explore every mission that ever left Earth's orbit toward the Moon.",
    image: moonImage,
    button: "Read Article",
  },
  {
    tag: "Biology in Space",
    title: "What Microgravity Does to the Human Body Over Time",
    summary:
      "Bones weaken. Muscles shrink. Blood pressure shifts toward the skull. Six months in orbit changes a human body in ways scientists are still working to fully understand.",
    image: biologyImage,
    button: "Read Article",
  },
  {
    tag: "Health in Space",
    title: "Medical Care Aboard the International Space Station",
    summary:
      "With no hospital 400 km above Earth, ISS astronauts rely on onboard ultrasound, telemedicine, and specially trained crewmates. Here is how healthcare works in orbit.",
    image: healthImage,
    button: "Read Article",
  },
];

const topicDirectory = [
  {
    name: "Mars Missions",
    desc: "Rovers, landing systems, mission history, and future exploration.",
    tag: "Planets",
  },
  {
    name: "Venus Missions",
    desc: "Harsh surface, Soviet missions, and why Venus is so hostile.",
    tag: "Planets",
  },
  {
    name: "Telescopes",
    desc: "James Webb, Hubble, and how observatories work beyond Earth.",
    tag: "Instruments",
  },
  {
    name: "Communication in Space",
    desc: "Signals, delay, antennas, encoding, and the Deep Space Network.",
    tag: "Engineering",
  },
  {
    name: "Rockets & Spacecraft",
    desc: "Stages, fuel, escape velocity, and spacecraft design basics.",
    tag: "Engineering",
  },
  {
    name: "ISS",
    desc: "Structure, daily life, power systems, and life in orbit.",
    tag: "Stations",
  },
];

const missionCards = [
  {
    title: "Mars Missions",
    sub: "Perseverance · Curiosity · NASA · ISRO · CNSA",
    image: marsImage,
  },
  {
    title: "Moon Exploration",
    sub: "Apollo · Artemis · Chandrayaan · Luna",
    image: moonImage,
  },
  {
    title: "Venus Missions",
    sub: "Venera · Magellan · Surface conditions",
    image: venusImage,
  },
];

const quickReads = [
  "What is Space?",
  "Where does space begin?",
  "Why space is black",
  "Smell of space",
  "Sound in space",
  "Temperature in space",
  "Sleeping in space",
  "Eating in space",
  "Washroom in space",
  "Radiation effects",
  "Moon gravity explained",
  "Deep Space Network",
];

export default function HomePage() {
  return (
    <div
      style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#080b14" }}
    >
      {/* ── SECTION 1: HERO ── */}
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          overflow: "hidden",
        }}
      >
        {/* Background image */}
        <img
          src="1.jpg"
          alt="Deep space background"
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
        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(8,11,20,0.45) 0%, rgba(8,11,20,0.2) 40%, rgba(8,11,20,0.85) 80%, rgba(8,11,20,1) 100%)",
            zIndex: 1,
          }}
        />


        {/* Hero content */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            padding: "0 clamp(1rem, 5vw, 2.5rem) clamp(3rem, 8vw, 5rem)",
            maxWidth: "900px",
          }}
        >
         
          {/* Headline */}
          <h1
            style={{
              fontFamily: "'Georgia', 'Times New Roman', serif",
              fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
              fontWeight: 400,
              lineHeight: 1.1,
              color: "#f0ece4",
              letterSpacing: "-0.01em",
              marginBottom: "1.75rem",
              marginTop: "2rem",
            }}
          >
            Explore space through
            <br />
            <span style={{ fontStyle: "italic", color: "#c8a96e" }}>
              missions, science,
            </span>
            <br />
            engineering and life
            <br />
            beyond Earth.
          </h1>

          {/* Subtext */}
          <p
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "1.05rem",
              lineHeight: 1.8,
              color: "rgba(240,236,228,0.7)",
              maxWidth: "520px",
              marginBottom: "2.5rem",
            }}
          >
            A deep archive covering 50+ topics — from how space begins to what
            happens to the human body in orbit.
          </p>

          {/* Buttons */}
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "3rem" }}>
            <button
              style={{
                padding: "0.85rem 2rem",
                background: "#c8a96e",
                color: "#080b14",
                border: "none",
                borderRadius: "2px",
                fontSize: "0.72rem",
                fontFamily: "'Georgia', serif",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                cursor: "pointer",
                fontWeight: 700,
              }}
            >
              Explore Topics
            </button>
            <button
              style={{
                padding: "0.85rem 2rem",
                background: "transparent",
                color: "#f0ece4",
                border: "1px solid rgba(240,236,228,0.3)",
                borderRadius: "2px",
                fontSize: "0.72rem",
                fontFamily: "'Georgia', serif",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              Browse Missions
            </button>
          </div>

          {/* Stats bar */}
          <div
            style={{
              display: "flex",
              gap: "3rem",
              borderTop: "1px solid rgba(200,169,110,0.25)",
              paddingTop: "2rem",
            }}
          >
            {[
              ["50+", "Pages of content"],
              ["8", "Major topic areas"],
              ["30+", "Missions covered"],
            ].map(([num, label]) => (
              <div key={label}>
                <p
                  style={{
                    fontFamily: "'Georgia', serif",
                    fontSize: "1.8rem",
                    color: "#c8a96e",
                    fontWeight: 400,
                    lineHeight: 1,
                    marginBottom: "0.4rem",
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

      {/* ── SECTION 2: CURIOSITY QUESTIONS TICKER ── */}
      <section
        style={{
          background: "#0e1220",
          borderTop: "1px solid rgba(200,169,110,0.15)",
          borderBottom: "1px solid rgba(200,169,110,0.15)",
          padding: "1.5rem 0",
          overflow: "hidden",
        }}
      >
        <p
          style={{
            fontSize: "0.62rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#c8a96e",
            padding: "0 2.5rem",
            marginBottom: "1rem",
          }}
        >
          Questions answered inside
        </p>
        <div
          style={{
            display: "flex",
            gap: "0.75rem",
            overflowX: "auto",
            padding: "0 2.5rem 0.5rem",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {curiosityQuestions.map((q) => (
            <button
              key={q}
              style={{
                flexShrink: 0,
                padding: "0.55rem 1.25rem",
                background: "transparent",
                border: "1px solid rgba(200,169,110,0.3)",
                borderRadius: "2px",
                color: "rgba(240,236,228,0.75)",
                fontSize: "0.82rem",
                fontFamily: "'Georgia', serif",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#c8a96e";
                e.currentTarget.style.color = "#c8a96e";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(200,169,110,0.3)";
                e.currentTarget.style.color = "rgba(240,236,228,0.75)";
              }}
            >
              {q}
            </button>
          ))}
        </div>
      </section>

      {/* ── SECTION 3: FEATURED STORY (MARS) ── */}
      <section
        style={{
          background: "#f5f0e8",
          padding: "5rem 2.5rem",
        }}
      >
        <p
          style={{
            fontSize: "0.62rem",
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            color: "#8d6e35",
            marginBottom: "3rem",
          }}
        >
          Featured Story
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 420px), 1fr))",
            gap: "4rem",
            alignItems: "center",
            maxWidth: "1200px",
          }}
        >
          {/* Image */}
          <div
            style={{
              borderRadius: "4px",
              overflow: "hidden",
              aspectRatio: "4/3",
            }}
          >
            <img
              src={marsImage}
              alt="Mars — the red planet"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>

          {/* Text */}
          <div>
            <p
              style={{
                fontSize: "0.62rem",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "#8d6e35",
                marginBottom: "1.25rem",
              }}
            >
              Mars Missions
            </p>
            <h2
              style={{
                fontFamily: "'Georgia', serif",
                fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                fontWeight: 400,
                lineHeight: 1.2,
                color: "#1a1208",
                marginBottom: "1.5rem",
                letterSpacing: "-0.01em",
              }}
            >
              Every Mars Mission Ever Sent — and What They Found
            </h2>
            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.85,
                color: "rgba(26,18,8,0.7)",
                marginBottom: "2rem",
                fontFamily: "'Georgia', serif",
              }}
            >
              From Mariner 4's grainy 1965 flyby images to Perseverance's
              Ingenuity helicopter — a complete guide to every spacecraft that
              has ever studied the red planet, what it discovered, and what comes
              next in humanity's push toward Mars.
            </p>
            <button
              style={{
                padding: "0.85rem 2rem",
                background: "transparent",
                color: "#1a1208",
                border: "1px solid rgba(26,18,8,0.3)",
                borderRadius: "2px",
                fontSize: "0.68rem",
                fontFamily: "'Georgia', serif",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              Read Feature
            </button>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: TOP STORIES (3 articles) ── */}
      <section style={{ background: "#ffffff", padding: "5rem 2.5rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "3rem",
            maxWidth: "1200px",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "0.62rem",
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                color: "#8d6e35",
                marginBottom: "0.75rem",
              }}
            >
              Top Stories
            </p>
            <h2
              style={{
                fontFamily: "'Georgia', serif",
                fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
                fontWeight: 400,
                color: "#111",
                lineHeight: 1.2,
              }}
            >
              Major topics, told like a front page.
            </h2>
          </div>
        </div>

        <div style={{ maxWidth: "1200px", display: "flex", flexDirection: "column", gap: "0" }}>
          {topStories.map((story, i) => (
            <article
              key={story.tag}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "3rem",
                alignItems: "center",
                padding: "3.5rem 0",
                borderTop: "1px solid rgba(0,0,0,0.1)",
                borderBottom: i === topStories.length - 1 ? "1px solid rgba(0,0,0,0.1)" : "none",
              }}
            >
              {/* Image — swap order for alternating layout */}
              {i % 2 !== 0 && (
                <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                  <img
                    src={story.image}
                    alt={story.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
              )}

              {/* Text */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "1rem" }}>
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
                    fontFamily: "'Georgia', serif",
                    fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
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
                <div>
                  <button
                    style={{
                      padding: "0.75rem 1.75rem",
                      background: "transparent",
                      color: "#111",
                      border: "1px solid rgba(0,0,0,0.2)",
                      borderRadius: "2px",
                      fontSize: "0.65rem",
                      fontFamily: "'Georgia', serif",
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      marginTop: "0.5rem",
                    }}
                  >
                    {story.button}
                  </button>
                </div>
              </div>

              {/* Image — for even index articles */}
              {i % 2 === 0 && (
                <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                  <img
                    src={story.image}
                    alt={story.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* ── SECTION 5: TOPIC DIRECTORY ── */}
      <section style={{ background: "#080b14", padding: "5rem 2.5rem" }}>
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
            Topic Directory
          </p>
          <h2
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "clamp(1.6rem, 3vw, 2.6rem)",
              fontWeight: 400,
              color: "#f0ece4",
              lineHeight: 1.25,
              marginBottom: "3.5rem",
              maxWidth: "600px",
            }}
          >
            Every subject, organised for deep reading.
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
              gap: "1px",
              border: "1px solid rgba(200,169,110,0.12)",
            }}
          >
            {topicDirectory.map((topic) => (
              <div
                key={topic.name}
                style={{
                  padding: "2rem 1.75rem",
                  background: "rgba(255,255,255,0.02)",
                  borderRight: "1px solid rgba(200,169,110,0.1)",
                  borderBottom: "1px solid rgba(200,169,110,0.1)",
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(200,169,110,0.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.02)")}
              >
                <p
                  style={{
                    fontSize: "0.58rem",
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    color: "rgba(200,169,110,0.55)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {topic.tag}
                </p>
                <h3
                  style={{
                    fontFamily: "'Georgia', serif",
                    fontSize: "1.2rem",
                    fontWeight: 400,
                    color: "#f0ece4",
                    marginBottom: "0.75rem",
                    lineHeight: 1.3,
                  }}
                >
                  {topic.name}
                </h3>
                <p
                  style={{
                    fontSize: "0.85rem",
                    lineHeight: 1.7,
                    color: "rgba(240,236,228,0.5)",
                    marginBottom: "1.5rem",
                  }}
                >
                  {topic.desc}
                </p>
                <p
                  style={{
                    fontSize: "0.62rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#c8a96e",
                    cursor: "pointer",
                  }}
                >
                  Explore Topic →
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: MISSION SPOTLIGHT — planet image cards ── */}
      <section style={{ background: "#f5f0e8", padding: "5rem 2.5rem" }}>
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
            Mission Spotlight
          </p>
          <h2
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "clamp(1.6rem, 3vw, 2.6rem)",
              fontWeight: 400,
              color: "#1a1208",
              marginBottom: "3rem",
              lineHeight: 1.2,
            }}
          >
            Where humanity has gone — and why.
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))", gap: "1.5rem" }}>
            {missionCards.map((card) => (
              <div
                key={card.title}
                style={{
                  position: "relative",
                  borderRadius: "4px",
                  overflow: "hidden",
                  aspectRatio: "3/4",
                  cursor: "pointer",
                }}
              >
                {/* Planet image */}
                <img
                  src={card.image}
                  alt={card.title}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                {/* Dark gradient overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(8,11,20,0.95) 0%, rgba(8,11,20,0.4) 50%, rgba(8,11,20,0.1) 100%)",
                  }}
                />
                {/* Text at bottom */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: "2rem 1.75rem",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "'Georgia', serif",
                      fontSize: "1.4rem",
                      fontWeight: 400,
                      color: "#f0ece4",
                      marginBottom: "0.5rem",
                      lineHeight: 1.2,
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.72rem",
                      color: "rgba(200,169,110,0.8)",
                      letterSpacing: "0.05em",
                      marginBottom: "1.25rem",
                    }}
                  >
                    {card.sub}
                  </p>
                  <button
                    style={{
                      padding: "0.6rem 1.25rem",
                      background: "transparent",
                      color: "#f0ece4",
                      border: "1px solid rgba(240,236,228,0.35)",
                      borderRadius: "2px",
                      fontSize: "0.62rem",
                      fontFamily: "'Georgia', serif",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                    }}
                  >
                    Read Missions →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: QUICK READS + AGENCY LOGOS ── */}
      <section style={{ background: "#0e1220", padding: "5rem 2.5rem" }}>
        <div
          style={{
            maxWidth: "1200px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 360px), 1fr))",
            gap: "5rem",
          }}
        >
          {/* Quick reads */}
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
              Quick Reads
            </p>
            <h2
              style={{
                fontFamily: "'Georgia', serif",
                fontSize: "1.8rem",
                fontWeight: 400,
                color: "#f0ece4",
                lineHeight: 1.3,
                marginBottom: "2.5rem",
              }}
            >
              Short answers to big space questions.
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 180px), 1fr))",
                gap: "0",
              }}
            >
              {quickReads.map((item) => (
                <a
                  key={item}
                  href="#"
                  style={{
                    display: "block",
                    padding: "0.9rem 0",
                    borderBottom: "1px solid rgba(200,169,110,0.12)",
                    fontSize: "0.88rem",
                    color: "rgba(240,236,228,0.65)",
                    fontFamily: "'Georgia', serif",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#c8a96e")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(240,236,228,0.65)")}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Agency logos + intro to space */}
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
              Agencies Covered
            </p>
            <h2
              style={{
                fontFamily: "'Georgia', serif",
                fontSize: "1.8rem",
                fontWeight: 400,
                color: "#f0ece4",
                lineHeight: 1.3,
                marginBottom: "1.5rem",
              }}
            >
              Missions from every major space agency on Earth.
            </h2>
            <p
              style={{
                fontSize: "0.9rem",
                lineHeight: 1.8,
                color: "rgba(240,236,228,0.5)",
                fontFamily: "'Georgia', serif",
                marginBottom: "2.5rem",
              }}
            >
              Ethyne covers missions from NASA, ISRO, Roscosmos, CNSA, ESA, and
              more — giving you a complete picture of global space exploration,
              not just one country's story.
            </p>

            {/* Logo strip */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "2rem",
                flexWrap: "wrap",
                padding: "1.5rem 0",
                borderTop: "1px solid rgba(200,169,110,0.15)",
              }}
            >
              <img
                src={nasaLogo}
                alt="NASA"
                style={{
                  height: "36px",
                  objectFit: "contain",
                  filter: "brightness(0) invert(1)",
                  opacity: 0.55,
                }}
              />
              <img
                src={isroImage}
                alt="ISRO"
                style={{
                  height: "40px",
                  objectFit: "contain",
                  filter: "brightness(0) invert(1)",
                  opacity: 0.55,
                }}
              />
              <img
                src={roscosmosImage}
                alt="Roscosmos"
                style={{
                  height: "36px",
                  objectFit: "contain",
                  filter: "brightness(0) invert(1)",
                  opacity: 0.55,
                }}
              />
              <span
                style={{
                  fontSize: "0.72rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(240,236,228,0.4)",
                }}
              >
                CNSA
              </span>
              <span
                style={{
                  fontSize: "0.72rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(240,236,228,0.4)",
                }}
              >
                ESA
              </span>
            </div>

            {/* Intro to space teaser */}
            <div
              style={{
                marginTop: "2.5rem",
                padding: "1.75rem",
                border: "1px solid rgba(200,169,110,0.2)",
                borderRadius: "2px",
              }}
            >
              <p
                style={{
                  fontSize: "0.6rem",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#c8a96e",
                  marginBottom: "0.75rem",
                }}
              >
                New to space?
              </p>
              <h3
                style={{
                  fontFamily: "'Georgia', serif",
                  fontSize: "1.1rem",
                  fontWeight: 400,
                  color: "#f0ece4",
                  marginBottom: "0.75rem",
                  lineHeight: 1.4,
                }}
              >
                Start with Introduction to Space
              </h3>
              <p
                style={{
                  fontSize: "0.82rem",
                  color: "rgba(240,236,228,0.5)",
                  lineHeight: 1.7,
                  marginBottom: "1.25rem",
                }}
              >
                What is space? Where does it begin? Why is it black? Start here
                if you're new to the archive.
              </p>
              <button
                style={{
                  padding: "0.65rem 1.5rem",
                  background: "transparent",
                  color: "#c8a96e",
                  border: "1px solid rgba(200,169,110,0.4)",
                  borderRadius: "2px",
                  fontSize: "0.62rem",
                  fontFamily: "'Georgia', serif",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                Begin Here →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}