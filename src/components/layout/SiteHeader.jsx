import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";

const navigation = [
  { label: "Science behind the Scenes", to: "/math" },
  { label: "Updates", to: "/updates" },
  { label: "About", to: "/about" },
  { label: "Planet Giants", to: "/planets" },
];

const exploreCategories = [
  {
    label: "Chemistry in Space",
    key: "chemistry",
    topics: [
      { label: "Space Fuels", to: "/chemistry/space-fuels" },
      { label: "Chemical Compositions in Every Planet", to: "/chemistry/planet-compositions" },
      { label: "Elements Found on Asteroids", to: "/chemistry/asteroid-elements" },
      { label: "How Chemicals & Acids React in Space", to: "/chemistry/reactions-in-space" },
      { label: "Does Evaporation Happen in Space?", to: "/chemistry/evaporation-in-space" },
      { label: "Can We Turn CO2 to O2 on Mars?", to: "/chemistry/co2-to-o2-mars" },
      { label: "Why Mars Has Only CO2 & Other Elements", to: "/chemistry/mars-atmosphere" },
      { label: "Organic Molecules in Deep Space", to: "/chemistry/organic-molecules" },
      { label: "Water Chemistry Beyond Earth", to: "/chemistry/water-in-space" },
    ],
  },
  {
    label: "Theories",
    key: "theories",
    topics: [
      { label: "The Big Bang Theory", to: "/theories/big-bang" },
      { label: "Dark Matter & Dark Energy", to: "/theories/dark-matter-dark-energy" },
      { label: "String Theory & Multiverse", to: "/theories/string-theory" },
      { label: "General Relativity", to: "/theories/general-relativity" },
      { label: "The Fermi Paradox", to: "/theories/fermi-paradox" },
    ],
  },
];

const voyagerLink = {
  label: "Voyager Golden Records",
  to: "/voyager-golden-record",
};

const allArticles = [
  ...navigation.map((n) => ({ label: n.label, to: n.to, group: "Pages" })),
  ...exploreCategories.flatMap((cat) =>
    cat.topics.map((t) => ({ label: t.label, to: t.to, group: cat.label }))
  ),
  { label: "Voyager Golden Records", to: voyagerLink.to, group: "Featured" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false);

  const [searchActive, setSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const hoverTimeoutRef = useRef(null);
  const searchInputRef = useRef(null);
  const searchWrapperRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchActive) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    } else {
      setSearchQuery("");
      setSearchResults([]);
    }
  }, [searchActive]);

  useEffect(() => {
    const q = searchQuery.trim().toLowerCase();

    if (!q) {
      setSearchResults([]);
      return;
    }

    const filtered = allArticles.filter(
      (article) =>
        article.label.toLowerCase().includes(q) ||
        article.group.toLowerCase().includes(q)
    );

    setSearchResults(filtered.slice(0, 8));
  }, [searchQuery]);

  useEffect(() => {
    function handleClick(e) {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target)) {
        setSearchActive(false);
      }
    }

    if (searchActive) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [searchActive]);

  const handleMouseEnter = () => {
    clearTimeout(hoverTimeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
      setExpandedCategory(null);
    }, 150);
  };

  function handleResultClick(result) {
    setSearchActive(false);
    setSearchQuery("");
    navigate(result.to);
  }

  function handleSearchKeyDown(e) {
    if (e.key === "Escape") setSearchActive(false);

    if (e.key === "Enter" && searchResults.length > 0) {
      handleResultClick(searchResults[0]);
    }
  }

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="page-shell flex min-h-[5.5rem] items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <img
            src="https://res.cloudinary.com/debzdkdon/image/upload/v1777133998/ethyne_vhm1zx.png"
            alt="Ethyne"
            className="h-10 w-10 rounded-full object-cover"
          />
          <span className="font-sans text-lg font-semibold uppercase tracking-[0.32em] text-white">
            Ethyne
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}

          <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              className="nav-link flex items-center gap-1.5 focus:outline-none"
              aria-haspopup="true"
              aria-expanded={dropdownOpen}
            >
              Explore
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                style={{
                  transition: "transform 0.2s",
                  transform: dropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                  opacity: 0.6,
                }}
              >
                <path
                  d="M2 4L6 8L10 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div
              style={{
                opacity: dropdownOpen ? 1 : 0,
                pointerEvents: dropdownOpen ? "auto" : "none",
                transform: dropdownOpen ? "translateY(0)" : "translateY(-6px)",
                transition: "opacity 0.18s ease, transform 0.18s ease",
              }}
              className="absolute right-0 top-full mt-3 w-72 rounded-xl border border-white/10 bg-[rgba(8,11,20,0.97)] shadow-2xl"
            >
              <div
                style={{
                  position: "absolute",
                  top: "-6px",
                  right: "18px",
                  width: 0,
                  height: 0,
                  borderLeft: "6px solid transparent",
                  borderRight: "6px solid transparent",
                  borderBottom: "6px solid rgba(255,255,255,0.10)",
                }}
              />

              <div className="p-2">
                {exploreCategories.map((cat) => (
                  <div key={cat.key}>
                    <button
                      className="flex w-full items-center justify-between px-3 pt-2 pb-1 text-[10px] uppercase tracking-[0.3em] text-white/30 hover:text-white/60 transition-colors"
                      onClick={() =>
                        setExpandedCategory(expandedCategory === cat.key ? null : cat.key)
                      }
                    >
                      {cat.label}
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 12 12"
                        fill="none"
                        style={{
                          transition: "transform 0.2s",
                          transform:
                            expandedCategory === cat.key ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                      >
                        <path
                          d="M2 4L6 8L10 4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <div
                      style={{
                        maxHeight: expandedCategory === cat.key ? "600px" : "0",
                        overflow: "hidden",
                        transition: "max-height 0.3s ease",
                      }}
                    >
                      {cat.topics.map((topic) => (
                        <NavLink
                          key={topic.to}
                          to={topic.to}
                          onClick={() => {
                            setDropdownOpen(false);
                            setExpandedCategory(null);
                          }}
                          className={({ isActive }) =>
                            `block rounded-lg px-3 py-2.5 text-sm tracking-wide transition-colors duration-150 ${
                              isActive
                                ? "bg-white/10 text-white"
                                : "text-white/60 hover:bg-white/5 hover:text-white"
                            }`
                          }
                        >
                          {topic.label}
                        </NavLink>
                      ))}
                    </div>

                    <div className="mx-3 my-1 border-t border-white/5" />
                  </div>
                ))}

                <Link
                  to={voyagerLink.to}
                  onClick={() => {
                    setDropdownOpen(false);
                    setExpandedCategory(null);
                  }}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm tracking-wide text-white/60 hover:bg-white/5 hover:text-white transition-colors duration-150"
                >
                  <span>{voyagerLink.label}</span>
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 12 12"
                    fill="none"
                    style={{ opacity: 0.4, flexShrink: 0 }}
                  >
                    <path
                      d="M2 10L10 2M10 2H5M10 2V7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div ref={searchWrapperRef} className="relative hidden lg:block">
            <div
              className="flex items-center gap-2 px-4"
              style={{
                width: "clamp(200px, 20vw, 300px)",
                height: "38px",
                borderRadius: "9999px",
                border: "1px solid rgba(255,255,255,0.18)",
                background: "rgba(255,255,255,0.06)",
                backdropFilter: "blur(8px)",
              }}
            >
              <Search
                size={15}
                strokeWidth={2.2}
                style={{
                  transform: "rotate(-12deg)",
                  color: searchQuery ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.35)",
                  flexShrink: 0,
                  transition: "color 0.2s",
                }}
              />

              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchActive(true);
                }}
                onFocus={() => setSearchActive(true)}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search articles..."
                className="flex-1 bg-transparent text-sm text-white outline-none border-none tracking-wide"
                style={{
                  minWidth: 0,
                  color: "#f0ece4",
                  caretColor: "#c8a96e",
                }}
              />

              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSearchActive(false);
                    searchInputRef.current?.focus();
                  }}
                  className="shrink-0 transition-colors"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                >
                  <X size={13} />
                </button>
              )}
            </div>

            {searchActive && searchResults.length > 0 && (
              <div
                className="absolute right-0 top-full mt-2 rounded-2xl border border-white/10 bg-[rgba(8,11,20,0.98)] shadow-2xl overflow-hidden"
                style={{ width: "clamp(240px, 24vw, 340px)" }}
              >
                {(() => {
                  const groups = {};

                  searchResults.forEach((result) => {
                    if (!groups[result.group]) groups[result.group] = [];
                    groups[result.group].push(result);
                  });

                  return Object.entries(groups).map(([group, items]) => (
                    <div key={group}>
                      <p className="px-4 pt-3 pb-1 text-[9px] uppercase tracking-[0.3em] text-white/25">
                        {group}
                      </p>

                      {items.map((result) => (
                        <button
                          key={result.to}
                          onClick={() => handleResultClick(result)}
                          className="flex items-center w-full px-4 py-2.5 text-sm text-white/60 hover:bg-white/5 hover:text-white transition-colors text-left"
                        >
                          <span className="tracking-wide">{result.label}</span>
                        </button>
                      ))}
                    </div>
                  ));
                })()}
              </div>
            )}

            {searchActive && searchQuery.trim().length > 0 && searchResults.length === 0 && (
              <div
                className="absolute right-0 top-full mt-2 rounded-2xl border border-white/10 bg-[rgba(8,11,20,0.98)] shadow-2xl px-4 py-4"
                style={{ width: "clamp(240px, 24vw, 340px)" }}
              >
                <p className="text-sm text-white/30 tracking-wide">
                  No results for "{searchQuery}"
                </p>
              </div>
            )}
          </div>

          <button
            className="flex lg:hidden flex-col justify-center items-center gap-[5px] w-9 h-9 rounded-sm"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span
              style={{
                display: "block",
                width: "22px",
                height: "2px",
                background: "#f0ece4",
                borderRadius: "2px",
                transition: "transform 0.25s, opacity 0.25s",
                transform: menuOpen ? "translateY(7px) rotate(45deg)" : "none",
              }}
            />
            <span
              style={{
                display: "block",
                width: "22px",
                height: "2px",
                background: "#f0ece4",
                borderRadius: "2px",
                transition: "opacity 0.2s",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                display: "block",
                width: "22px",
                height: "2px",
                background: "#f0ece4",
                borderRadius: "2px",
                transition: "transform 0.25s, opacity 0.25s",
                transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : "none",
              }}
            />
          </button>
        </div>
      </div>

      <div
        style={{
          maxHeight: menuOpen ? "900px" : "0",
          overflow: "hidden",
          transition: "max-height 0.35s ease",
          background: "rgba(8,11,20,0.97)",
          borderTop: menuOpen ? "1px solid rgba(255,255,255,0.08)" : "none",
        }}
        className="lg:hidden"
      >
        <div className="px-6 pt-4 pb-2">
          <div
            className="flex items-center gap-2 px-4"
            style={{
              height: "40px",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.05)",
            }}
          >
            <Search
              size={14}
              strokeWidth={2.2}
              style={{
                transform: "rotate(-12deg)",
                color: "rgba(255,255,255,0.35)",
                flexShrink: 0,
              }}
            />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && searchResults.length > 0) {
                  handleResultClick(searchResults[0]);
                  setMenuOpen(false);
                }
              }}
              placeholder="Search articles..."
              className="flex-1 bg-transparent text-sm text-white placeholder-white/30 outline-none border-none tracking-wide"
            />

            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-white/30 hover:text-white/60"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {searchQuery.trim().length > 0 && searchResults.length > 0 && (
            <div className="mt-2 rounded-2xl border border-white/10 bg-[rgba(8,11,20,0.99)] overflow-hidden">
              {searchResults.map((result) => (
                <button
                  key={result.to}
                  onClick={() => {
                    handleResultClick(result);
                    setMenuOpen(false);
                    setSearchQuery("");
                  }}
                  className="flex items-center justify-between w-full px-4 py-2.5 text-sm text-white/55 hover:bg-white/5 hover:text-white transition-colors text-left border-b border-white/5 last:border-none"
                >
                  <div>
                    <span className="tracking-wide">{result.label}</span>
                    <span className="block text-[10px] text-white/25 tracking-[0.15em] uppercase mt-0.5">
                      {result.group}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {searchQuery.trim().length > 0 && searchResults.length === 0 && (
            <p className="mt-2 px-2 text-xs text-white/25 tracking-wide">
              No articles found.
            </p>
          )}
        </div>

        <nav className="flex flex-col px-6 py-2 gap-1">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `nav-link block py-3 border-b border-white/5 text-sm tracking-widest uppercase ${
                  isActive ? "nav-link-active" : ""
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="border-b border-white/5">
            <button
              className="flex w-full items-center justify-between py-3 text-sm tracking-widest uppercase text-white/60 hover:text-white transition-colors"
              onClick={() => setMobileExploreOpen((prev) => !prev)}
              aria-expanded={mobileExploreOpen}
            >
              Explore
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                style={{
                  transition: "transform 0.2s",
                  transform: mobileExploreOpen ? "rotate(180deg)" : "rotate(0deg)",
                  opacity: 0.5,
                  flexShrink: 0,
                }}
              >
                <path
                  d="M2 4L6 8L10 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div
              style={{
                maxHeight: mobileExploreOpen ? "900px" : "0",
                overflow: "hidden",
                transition: "max-height 0.35s ease",
              }}
            >
              {exploreCategories.map((cat) => (
                <div key={cat.key} className="pl-3">
                  <button
                    className="flex w-full items-center justify-between py-2 text-[10px] uppercase tracking-[0.3em] text-white/40 hover:text-white/70 transition-colors"
                    onClick={() =>
                      setMobileExpanded((prev) => ({
                        ...prev,
                        [cat.key]: !prev[cat.key],
                      }))
                    }
                  >
                    {cat.label}
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 12 12"
                      fill="none"
                      style={{
                        transition: "transform 0.2s",
                        transform: mobileExpanded[cat.key]
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                        flexShrink: 0,
                        marginRight: "4px",
                      }}
                    >
                      <path
                        d="M2 4L6 8L10 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  <div
                    style={{
                      maxHeight: mobileExpanded[cat.key] ? "500px" : "0",
                      overflow: "hidden",
                      transition: "max-height 0.3s ease",
                    }}
                  >
                    <div className="flex flex-col gap-0 pb-2 pl-3">
                      {cat.topics.map((topic) => (
                        <NavLink
                          key={topic.to}
                          to={topic.to}
                          onClick={() => {
                            setMenuOpen(false);
                            setMobileExpanded({});
                            setMobileExploreOpen(false);
                          }}
                          className={({ isActive }) =>
                            `block py-2.5 text-xs tracking-wider border-b border-white/5 transition-colors ${
                              isActive ? "text-white" : "text-white/50 hover:text-white"
                            }`
                          }
                        >
                          {topic.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              <Link
                to={voyagerLink.to}
                onClick={() => {
                  setMenuOpen(false);
                  setMobileExploreOpen(false);
                }}
                className="flex items-center justify-between pl-3 pr-1 py-2.5 text-xs tracking-wider text-white/50 hover:text-white transition-colors border-b border-white/5"
              >
                <span>{voyagerLink.label}</span>
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 12 12"
                  fill="none"
                  style={{ opacity: 0.35, flexShrink: 0, marginRight: "4px" }}
                >
                  <path
                    d="M2 10L10 2M10 2H5M10 2V7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
