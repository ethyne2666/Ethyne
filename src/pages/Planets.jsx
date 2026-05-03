const heroImage =
  "https://upload.wikimedia.org/wikipedia/commons/c/cb/Planets2013.svg";

const solarSystemImage =
  "https://upload.wikimedia.org/wikipedia/commons/9/95/The_Solar_System.jpg";

const sunImage =
  "https://upload.wikimedia.org/wikipedia/commons/4/4c/Sun_white.jpg";

const asteroidImage =
  "https://upload.wikimedia.org/wikipedia/commons/5/51/PIA15678_Vesta_fullglobe5.jpg";

const featuredBodies = [
  {
    tag: "Mercury",
    title: "The smallest planet and the closest one to the Sun.",
    summary:
      "Mercury races around the Sun in just 88 Earth days. It has almost no atmosphere to trap heat, so its temperatures swing between extreme daytime heat and freezing nighttime cold.",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg",
    button: "Read Mercury",
    facts: ["1st planet", "Terrestrial world", "Year: 88 Earth days", "No moons"],
  },
  {
    tag: "Venus",
    title: "A planet of crushing pressure, thick clouds, and runaway heat.",
    summary:
      "Venus is similar in size to Earth, but its atmosphere traps heat so effectively that it is the hottest planet in the solar system. It also rotates in the opposite direction from most planets.",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg",
    button: "Read Venus",
    facts: ["2nd planet", "Terrestrial world", "Year: 225 Earth days", "Hottest planet"],
  },
  {
    tag: "Earth",
    title: "The only known world that supports life.",
    summary:
      "Earth has liquid water on its surface, a protective atmosphere, and a magnetic field that helps shield life from harmful solar radiation. It remains our reference point for studying all other planets.",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg",
    button: "Read Earth",
    facts: ["3rd planet", "Terrestrial world", "Year: 365 days", "1 moon"],
  },
  {
    tag: "Mars",
    title: "A cold desert world and the most explored planet after Earth.",
    summary:
      "Mars has seasons, polar caps, giant volcanoes, and evidence that liquid water once existed on its surface. It is also the only planet where humans have sent rovers to explore the ground directly.",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg",
    button: "Read Mars",
    facts: ["4th planet", "Terrestrial world", "Year: 687 Earth days", "2 moons"],
  },
];

const outerPlanets = [
  {
    name: "Jupiter",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg",
    type: "Gas giant",
    year: "11.8 Earth years",
    note: "The largest planet in the solar system, famous for the Great Red Spot and powerful storms.",
  },
  {
    name: "Saturn",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg",
    type: "Gas giant",
    year: "29.4 Earth years",
    note: "Best known for its brilliant ring system made of ice, rock, and dust.",
  },
  {
    name: "Uranus",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg",
    type: "Ice giant",
    year: "84 Earth years",
    note: "An ice giant that rotates on its side, making its seasons unlike any other planet.",
  },
  {
    name: "Neptune",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg",
    type: "Ice giant",
    year: "165 Earth years",
    note: "A dark, cold, windy planet far from the Sun, with some of the fastest winds in the solar system.",
  },
];

const planetDirectory = [
  {
    title: "Mercury",
    order: "1st from the Sun",
    text: "Small, rocky, heavily cratered, and exposed to major temperature extremes.",
  },
  {
    title: "Venus",
    order: "2nd from the Sun",
    text: "Thick carbon-dioxide atmosphere, sulfuric acid clouds, and extreme surface heat.",
  },
  {
    title: "Earth",
    order: "3rd from the Sun",
    text: "Liquid water, active geology, breathable atmosphere, and known life.",
  },
  {
    title: "Mars",
    order: "4th from the Sun",
    text: "Dusty, cold, and dry with ancient river valleys, ice caps, and giant canyons.",
  },
  {
    title: "Jupiter",
    order: "5th from the Sun",
    text: "The largest planet, mostly hydrogen and helium, with major storms and many moons.",
  },
  {
    title: "Saturn",
    order: "6th from the Sun",
    text: "A ringed gas giant with a low density and an enormous family of moons.",
  },
  {
    title: "Uranus",
    order: "7th from the Sun",
    text: "An ice giant with a pale blue color from methane and an unusual sideways tilt.",
  },
  {
    title: "Neptune",
    order: "8th from the Sun",
    text: "Deep blue, distant, and extremely windy, with a dynamic and active atmosphere.",
  },
];

const starAndAsteroidNotes = [
  {
    tag: "The Sun",
    title: "The star at the center of the solar system.",
    text: "The Sun is a 4.5-billion-year-old yellow dwarf star made mostly of hydrogen and helium. Its gravity holds the entire solar system together, from the planets to the smallest bits of debris.",
    image: "https://science.nasa.gov/wp-content/uploads/2023/05/pia03149-copy.jpg",
    button: "Read About the Sun",
  },
  {
    tag: "Asteroids",
    title: "Rocky remnants left over from the formation of the solar system.",
    text: "Most asteroids orbit between Mars and Jupiter in the main asteroid belt. NASA describes them as ancient rocky bodies that never became planets, and together they preserve clues about the early solar system.",
    image: "https://i.natgeofe.com/k/61f00209-7fee-439b-bc07-5bcafccd8fd6/asteroid_3x2.jpg",
    button: "Read About Asteroids",
  },
];

export default function Planets() {
  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#080b14" }}>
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
          src="https://images.imagerenderer.com/images/artworkimages/mediumlarge/2/sun-and-nine-planets-orbiting-adventtr.jpg"
          alt="Solar system"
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
              "linear-gradient(to bottom, rgba(8,11,20,0.52) 0%, rgba(8,11,20,0.16) 34%, rgba(8,11,20,0.84) 78%, rgba(8,11,20,1) 100%)",
            zIndex: 1,
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 2,
            padding: "0 2.5rem 4.5rem",
            maxWidth: "980px",
            marginTop: "2rem",
          }}
        >

          <h1
            style={{
              fontFamily: "'Georgia', 'Times New Roman', serif",
              fontSize: "clamp(2.7rem, 5.8vw, 5.2rem)",
              fontWeight: 400,
              lineHeight: 1.08,
              color: "#f0ece4",
              letterSpacing: "-0.015em",
              marginBottom: "1.6rem",
              maxWidth: "920px",
            }}
          >
            Explore the
            <br />
            <span style={{ fontStyle: "italic", color: "#c8a96e" }}>
              planets, the Sun,
            </span>
            <br />
            and the smaller worlds
            <br />
            of our solar system.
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
            This page can work as a complete solar system overview, covering the eight planets,
            the star at the center, and smaller bodies like asteroids that preserve the earliest
            history of planetary formation.
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2.4rem" }}>
            <button
              style={{
                padding: "0.85rem 2rem",
                background: "#c8a96e",
                color: "#080b14",
                border: "none",
                borderRadius: "2px",
                fontSize: "0.72rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                cursor: "pointer",
                fontWeight: 700,
              }}
            >
              Explore Planets
            </button>
            <button
              style={{
                padding: "0.85rem 2rem",
                background: "transparent",
                color: "#f0ece4",
                border: "1px solid rgba(240,236,228,0.3)",
                borderRadius: "2px",
                fontSize: "0.72rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              Browse Solar System
            </button>
          </div>

          <div
            style={{
              display: "flex",
              gap: "3rem",
              flexWrap: "wrap",
              borderTop: "1px solid rgba(200,169,110,0.22)",
              paddingTop: "1.8rem",
            }}
          >
            {[
              ["8", "Planets"],
              ["1", "Central star"],
              ["1.4M+", "Asteroids"],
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
              Inner Planets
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
              The rocky worlds closest to the Sun.
            </h2>
          </div>
        </div>

        <div style={{ maxWidth: "1200px", display: "flex", flexDirection: "column", gap: "0" }}>
          {featuredBodies.map((story, i) => (
            <article
              key={story.tag}
              style={{
                display: "grid",
                gridTemplateColumns: i % 2 === 0 ? "0.9fr 1.1fr" : "1.1fr 0.9fr",
                gap: "3rem",
                alignItems: "center",
                padding: "3.5rem 0",
                borderTop: "1px solid rgba(0,0,0,0.1)",
                borderBottom: i === featuredBodies.length - 1 ? "1px solid rgba(0,0,0,0.1)" : "none",
              }}
            >
              {i % 2 !== 0 && (
                <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                  <img
                    src={story.image}
                    alt={story.tag}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
              )}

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

                <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", marginTop: "0.25rem" }}>
                  {story.facts.map((fact) => (
                    <span
                      key={fact}
                      style={{
                        padding: "0.45rem 0.8rem",
                        border: "1px solid rgba(0,0,0,0.12)",
                        fontSize: "0.62rem",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "#8d6e35",
                      }}
                    >
                      {fact}
                    </span>
                  ))}
                </div>

                <div>
                  <button
                    style={{
                      padding: "0.75rem 1.75rem",
                      background: "transparent",
                      color: "#111",
                      border: "1px solid rgba(0,0,0,0.2)",
                      borderRadius: "2px",
                      fontSize: "0.65rem",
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

              {i % 2 === 0 && (
                <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                  <img
                    src={story.image}
                    alt={story.tag}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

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
            Outer Planets
          </p>
          <h2
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "clamp(1.6rem, 3vw, 2.6rem)",
              fontWeight: 400,
              color: "#f0ece4",
              lineHeight: 1.25,
              marginBottom: "3rem",
              maxWidth: "640px",
            }}
          >
            The giant worlds that dominate the outer solar system.
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "1.5rem",
            }}
          >
            {outerPlanets.map((planet) => (
              <div
                key={planet.name}
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(200,169,110,0.12)",
                  overflow: "hidden",
                }}
              >
                <div style={{ aspectRatio: "16/10", overflow: "hidden" }}>
                  <img
                    src={planet.image}
                    alt={planet.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
                <div style={{ padding: "2rem 1.75rem" }}>
                  <p
                    style={{
                      fontSize: "0.58rem",
                      letterSpacing: "0.28em",
                      textTransform: "uppercase",
                      color: "rgba(200,169,110,0.6)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {planet.type}
                  </p>
                  <h3
                    style={{
                      fontFamily: "'Georgia', serif",
                      fontSize: "1.5rem",
                      fontWeight: 400,
                      color: "#f0ece4",
                      marginBottom: "0.8rem",
                    }}
                  >
                    {planet.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "rgba(240,236,228,0.55)",
                      marginBottom: "0.8rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.14em",
                    }}
                  >
                    Year: {planet.year}
                  </p>
                  <p
                    style={{
                      fontSize: "0.92rem",
                      lineHeight: 1.8,
                      color: "rgba(240,236,228,0.58)",
                    }}
                  >
                    {planet.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
            Planet Directory
          </p>
          <h2
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "clamp(1.6rem, 3vw, 2.6rem)",
              fontWeight: 400,
              color: "#1a1208",
              marginBottom: "3rem",
              lineHeight: 1.2,
              maxWidth: "640px",
            }}
          >
            Every major world in the solar system, arranged for quick reading.
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "1.5rem",
            }}
          >
            {planetDirectory.map((planet) => (
              <div
                key={planet.title}
                style={{
                  padding: "1.8rem 1.5rem",
                  background: "#ffffff",
                  border: "1px solid rgba(26,18,8,0.08)",
                }}
              >
                <p
                  style={{
                    fontSize: "0.58rem",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    color: "#8d6e35",
                    marginBottom: "0.85rem",
                  }}
                >
                  {planet.order}
                </p>
                <h3
                  style={{
                    fontFamily: "'Georgia', serif",
                    fontSize: "1.25rem",
                    fontWeight: 400,
                    color: "#1a1208",
                    marginBottom: "0.8rem",
                    lineHeight: 1.3,
                  }}
                >
                  {planet.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.9rem",
                    lineHeight: 1.8,
                    color: "rgba(26,18,8,0.65)",
                  }}
                >
                  {planet.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
              Stars and Small Bodies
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
              Beyond the planets, the solar system is shaped by its star and its leftovers.
            </h2>
          </div>
        </div>

        <div style={{ maxWidth: "1200px", display: "flex", flexDirection: "column", gap: "0" }}>
          {starAndAsteroidNotes.map((item, i) => (
            <article
              key={item.tag}
              style={{
                display: "grid",
                gridTemplateColumns: i % 2 === 0 ? "0.9fr 1.1fr" : "1.1fr 0.9fr",
                gap: "3rem",
                alignItems: "center",
                padding: "3.5rem 0",
                borderTop: "1px solid rgba(0,0,0,0.1)",
                borderBottom: i === starAndAsteroidNotes.length - 1 ? "1px solid rgba(0,0,0,0.1)" : "none",
              }}
            >
              {i % 2 !== 0 && (
                <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                  <img
                    src={item.image}
                    alt={item.tag}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
              )}

              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "1rem" }}>
                <p
                  style={{
                    fontSize: "0.62rem",
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    color: "#8d6e35",
                  }}
                >
                  {item.tag}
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
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.95rem",
                    lineHeight: 1.85,
                    color: "rgba(0,0,0,0.62)",
                    fontFamily: "'Georgia', serif",
                  }}
                >
                  {item.text}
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
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      marginTop: "0.5rem",
                    }}
                  >
                    {item.button}
                  </button>
                </div>
              </div>

              {i % 2 === 0 && (
                <div style={{ borderRadius: "4px", overflow: "hidden", aspectRatio: "16/10" }}>
                  <img
                    src={item.image}
                    alt={item.tag}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
