import { useEffect, useRef, useState } from "react";
import Footer from "./Footer";

// Helper to get correct asset path with base URL for GitHub Pages
const baseUrl = import.meta.env.BASE_URL || "/";
const asset = (path: string) => `${baseUrl}${path.replace(/^\//, "")}`;

type IconName =
  | "search"
  | "casino"
  | "sports"
  | "bolt"
  | "cup"
  | "box"
  | "home"
  | "gift"
  | "bell"
  | "wallet"
  | "chevron"
  | "double-chevron"
  | "close"
  | "arrow"
  | "globe"
  | "help"
  | "rocket"
  | "dice"
  | "shield"
  | "star"
  | "lightning"
  | "people"
  | "apps"
  | "header-gift"
  | "header-cup"
  | "game-controller"
  | "slot-diamond"
  | "volume-high"
  | "volume-low"
  | "volume-mute"
  | "plane";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  if (
    name === "lightning" ||
    name === "people" ||
    name === "apps" ||
    name === "header-gift" ||
    name === "header-cup" ||
    name === "game-controller" ||
    name === "slot-diamond"
  ) {
    const assets = {
      lightning: asset("icons/lightning-svgrepo-com.svg"),
      people: asset("icons/people-svgrepo-com-filled.svg"),
      apps: asset("icons/app-apps-applications-tiles-svgrepo-com.svg"),
      "header-gift": asset("icons/gift-svgrepo-com.svg"),
      "header-cup": asset("icons/cup-1-svgrepo-com.svg"),
      "game-controller": asset("icons/game-poker-chip-svgrepo-com.svg"),
      "slot-diamond": asset("icons/diamond-game-svgrepo-com.svg"),
    };
    return (
      <span
        className="uploaded-icon"
        data-icon={name}
        aria-hidden="true"
        style={{
          width: size,
          height: size,
          maskImage: `url("${assets[name]}")`,
          WebkitMaskImage: `url("${assets[name]}")`,
        }}
      />
    );
  }
  const paths: Record<
    Exclude<
      IconName,
      | "lightning"
      | "people"
      | "apps"
      | "header-gift"
      | "header-cup"
      | "game-controller"
      | "slot-diamond"
    >,
    string
  > = {
    search:
      "M10.5 2a8.5 8.5 0 1 0 5.1 15.3l4.4 4.4a1.6 1.6 0 0 0 2.2-2.2l-4.4-4.4A8.5 8.5 0 0 0 10.5 2Zm0 3a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z",
    casino:
      "M8 2h8v3h2a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h2V2Zm-1 7v5h2V9H7Zm4 0v5h2V9h-2Zm4 0v5h2V9h-2ZM7 17v2h10v-2H7Z",
    sports:
      "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 6-4 3 1.5 4.5h5L16 11l-4-3Zm-.7-5h1.4v4h-1.4V3ZM17 9l3.5-1 .4 1.4-3.5 1L17 9Zm-1.5 7 2.4 3.2-1.2.8-2.4-3.2 1.2-.8Zm-7 0 1.2.8L7.3 20l-1.2-.8L8.5 16ZM7 9l-.4 1.4-3.5-1L3.5 8 7 9Z",
    bolt: "M14.8 1.5 3.6 13.8a1 1 0 0 0 .7 1.7h6l-1.1 7L20.4 10a1 1 0 0 0-.7-1.7h-6l1.1-6.8Z",
    cup: "M7 2h10v3h5v3a6 6 0 0 1-6 6h-.5a5 5 0 0 1-2 1.6V19H17v3H7v-3h3.5v-3.4a5 5 0 0 1-2-1.6H8a6 6 0 0 1-6-6V5h5V2Zm0 5H4v1a4 4 0 0 0 3.1 3.9L7 7Zm10 0v3c0 .7 0 1.3-.1 1.9A4 4 0 0 0 20 8V7h-3Z",
    box: "m12 1 10 5.5L12 12 2 6.5 12 1ZM2 9l9 5v9l-9-5V9Zm11 5 9-5v9l-9 5v-9Z",
    home: "m12 2 10 8.8-1.8 2L19 11.7V21h-5v-6h-4v6H5v-9.3l-1.2 1.1-1.8-2L12 2Z",
    gift: "M7 2a4 4 0 0 0-3.5 6H2v5h9V8H8a2 2 0 1 1 2-2h2a4 4 0 0 0-5-4Zm10 0a4 4 0 0 0-5 4h2a2 2 0 1 1 2 2h-3v5h9V8h-1.5A4 4 0 0 0 17 2ZM4 15v7h7v-7H4Zm9 0v7h7v-7h-7Z",
    bell: "M10.5 3a1.5 1.5 0 0 1 3 0v.2A6.5 6.5 0 0 1 18.5 9v3.5c0 1.6.6 3.1 1.8 4.3l.4.5a1 1 0 0 1-.7 1.7H4a1 1 0 0 1-.7-1.7l.4-.5a6 6 0 0 0 1.8-4.3V9a6.5 6.5 0 0 1 5-5.8V3ZM9 21h6a3.1 3.1 0 0 1-6 0Z",
    wallet:
      "M5 3h13a2 2 0 0 1 2 2v1H5a1 1 0 0 0 0 2h15a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm10 9v6h7v-6h-7Zm2 1.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z",
    chevron: "m8.5 3 9 9-9 9-2-2 7-7-7-7 2-2Z",
    "double-chevron": "m4 4 8 8-8 8-2-2 6-6-6-6 2-2Zm9 0 8 8-8 8-2-2 6-6-6-6 2-2Z",
    close: "m6 4 6 6 6-6 2 2-6 6 6 6-2 2-6-6-6 6-2-2 6-6-6-6 2-2Z",
    arrow: "m14 3 9 9-9 9-2-2 5.5-5.5H2v-3h15.5L12 5l2-2Z",
    globe:
      "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2c-.8 0-2 2-2.5 5h5C14 6 12.8 4 12 4ZM4.6 9h2.9c.2-1.5.6-3 1.2-4.2A8 8 0 0 0 4.6 9Zm10.7-4.2c.6 1.2 1 2.7 1.2 4.2h2.9a8 8 0 0 0-4.1-4.2ZM4.1 11a8 8 0 0 0 0 2h3a25 25 0 0 1 0-2h-3Zm5 0v2h5.8v-2H9.1Zm7.8 0v2h3a8 8 0 0 0 0-2h-3ZM4.6 15a8 8 0 0 0 4.1 4.2c-.6-1.2-1-2.7-1.2-4.2H4.6Zm4.9 0c.5 3 1.7 5 2.5 5s2-2 2.5-5h-5Zm7 0c-.2 1.5-.6 3-1.2 4.2a8 8 0 0 0 4.1-4.2h-2.9Z",
    help: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-4 7a4 4 0 1 1 6 3.5c-.7.4-1 1-1 1.5v1h-2v-1c0-1.5.8-2.6 2-3.3a2 2 0 1 0-3-1.7H8Zm4 8a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z",
    rocket:
      "M22 2c-7-.4-13 3-15 9l6 6c6-2 9.4-8 9-15Zm-6 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM6 9 2 11v6l4-3V9Zm9 9-5 0-3 4h6l2-4ZM5 16c-2 1-3 3-3 6 3 0 5-1 6-3l-3-3Z",
    dice: "M6 2h12a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4Zm1.5 4A1.5 1.5 0 1 0 7.5 9 1.5 1.5 0 0 0 7.5 6Zm9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM12 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm-4.5 4.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z",
    shield:
      "m12 1 9 4v7c0 6-9 11-9 11S3 18 3 12V5l9-4Zm4.2 6.8L10.5 14 8 11.5 6.5 13l4 4 7.2-7.8-1.5-1.4Z",
    star: "m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9-6.2-3.3-6.2 3.3L7 14.2 2 9.3l6.9-1L12 2Z",
    "volume-high":
      "M3 9v6h4l5 4V5L7 9H3Zm12.5-.5a5 5 0 0 1 0 7l-1.4-1.4a3 3 0 0 0 0-4.2l1.4-1.4Zm2.9-2.9a9 9 0 0 1 0 12.8L17 17a7 7 0 0 0 0-10l1.4-1.4Z",
    "volume-low": "M3 9v6h4l5 4V5L7 9H3Zm12.5-.5a5 5 0 0 1 0 7l-1.4-1.4a3 3 0 0 0 0-4.2l1.4-1.4Z",
    "volume-mute":
      "M3 9v6h4l5 4V5L7 9H3Zm12 .4 1.4-1.4 2.1 2.1L20.6 8 22 9.4l-2.1 2.1L22 13.6 20.6 15l-2.1-2.1L16.4 15 15 13.6l2.1-2.1L15 9.4Z",
    plane:
      "M21.7 2.3a1 1 0 0 0-1.1-.2L2.6 9a1 1 0 0 0 0 1.9l7.1 2.9 2.9 7.6a1 1 0 0 0 1.9 0l7.4-18a1 1 0 0 0-.2-1.1ZM9.8 11.7l7.4-5-5 7.4-2.4-2.4Z",
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
      fillRule="evenodd"
      clipRule="evenodd"
      data-icon={name}
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

// Cases uses a raster render; the other games use SVG artwork
const artSrc = (art: string) => (art === "cases" ? asset("art/cases.png") : asset(`art/${art}.svg`));

// Sample activity counts, consistent with the homepage's demo activity data.
const slots = [
  { slug: "sweet-bonanza", name: "Sweet Bonanza", playing: 218 },
  { slug: "big-bass-golden-lake", name: "Big Bass: Secrets of the Golden Lake", playing: 167 },
  { slug: "caramelo-sortudo", name: "Caramelo Sortudo", playing: 192 },
  { slug: "le-zeus", name: "Le Zeus", playing: 286 },
  { slug: "magnetic-coins", name: "Magnetic Coins", playing: 145 },
  { slug: "vikings-hollywood", name: "Vikings Go to Hollywood", playing: 326 },
  { slug: "mighty-wild-panther", name: "Mighty Wild Panther", playing: 304 },
  { slug: "majestic-dark-werewolf", name: "Majestic Dark Werewolf", playing: 176 },
  { slug: "cheeky-fruits", name: "Jackpot Cheeky Fruits 6 Deluxe", playing: 243 },
];

const games = [
  {
    name: "Cases",
    art: "cases",
    icon: "box" as IconName,
    description: "Something extraordinary is waiting inside.",
  },
  {
    name: "Upgrade",
    art: "upgrade",
    icon: "bolt" as IconName,
    description: "Take your collection to the next level.",
  },
  {
    name: "Crash",
    art: "crash",
    icon: "rocket" as IconName,
    description: "A little altitude. A lot of anticipation.",
  },
  {
    name: "Mines",
    art: "mines",
    icon: "casino" as IconName,
    description: "Discover what lies beneath the surface.",
  },
  {
    name: "Dice",
    art: "dice",
    icon: "dice" as IconName,
    description: "A classic, with a whole new perspective.",
  },
  {
    name: "Blackjack",
    art: "blackjack",
    icon: "casino" as IconName,
    description: "Meet your next favorite table classic.",
  },
];
// Fictional demo profiles with illustrative stock portraits, not real player accounts.
const players = [
  { name: "alex.r", avatar: asset("avatars/alex.jpg"), amount: "12.80" },
  { name: "marina_92", avatar: asset("avatars/marina.jpg"), amount: "8.25" },
  { name: "daniel.k", avatar: asset("avatars/daniel.jpg"), amount: "24.00" },
  { name: "chris_84", avatar: asset("avatars/chris.jpg"), amount: "6.40" },
  { name: "sofia.m", avatar: asset("avatars/sofia.jpg"), amount: "18.50" },
  { name: "tom_w", avatar: asset("avatars/tom.jpg"), amount: "3.60" },
  { name: "nina.07", avatar: asset("avatars/nina.jpg"), amount: "10.20" },
  { name: "james_h", avatar: asset("avatars/james.jpg"), amount: "15.00" },
];
const bets = [
  { game: "Crash", avatar: 0, bet: 3.1, multiplier: 0, payout: 0 },
  { game: "Dice", avatar: 1, bet: 12.5, multiplier: 2.4, payout: 30 },
  { game: "Mines", avatar: 2, bet: 8.0, multiplier: 1.85, payout: 14.8 },
  { game: "Blackjack", avatar: 3, bet: 100, multiplier: 2.5, payout: 250 },
  { game: "Cases", avatar: 4, bet: 25, multiplier: 12.8, payout: 320 },
  { game: "Upgrade", avatar: 5, bet: 150, multiplier: 0, payout: 0 },
  { game: "Crash", avatar: 6, bet: 200, multiplier: 4.6, payout: 920 },
];
const amountFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
// Preview value until account-level progress is connected.
const levelProgress = 68;
const promotionSlides = [
  {
    name: "Cashback",
    heading: ["Remember the cashback?", "For every action!"],
    image: asset("art/cashback-banner-2.png"),
    fullBleed: true,
    alt: "Red-haired woman in a green suit and hat holding banknotes beneath a rainbow",
    action: "Spin",
    icon: "header-gift" as IconName,
    title: "Daily wheel",
    description: "A new day. A new spin. Check back for your next opportunity.",
  },
  {
    name: "Daily wheel",
    heading: ["Daily wheel", "Try your luck for free"],
    image: asset("art/wheel.svg"),
    alt: "Sculpted green daily prize wheel",
    action: "Spin",
    icon: "casino" as IconName,
    title: "Daily wheel",
    description: "A new day. A new spin. Check back for your next opportunity.",
  },
  {
    name: "Community",
    heading: ["Telegram", "Promo-codes & offers"],
    image: asset("art/community.svg"),
    alt: "Purple treasure chest and floating paper plane",
    action: "Discover more",
    icon: "plane" as IconName,
    title: "Welcome to the community",
    description:
      "Find your people, share your favorites, and discover more from the world of 2lose.",
  },
];

export default function App() {
  const [promotionIndex, setPromotionIndex] = useState(0);
  const promotion = promotionSlides[promotionIndex];
  const [menuOpen, setMenuOpen] = useState(false);
  const [volume, setVolume] = useState(() => {
    const saved = Number(localStorage.getItem("2lose-volume"));
    return Number.isFinite(saved) && localStorage.getItem("2lose-volume") !== null ? saved : 70;
  });
  const [muted, setMuted] = useState(() => localStorage.getItem("2lose-muted") === "1");
  const [side, setSide] = useState("Casino");
  const [tab, setTab] = useState("Main");
  const [activity, setActivity] = useState("All Bets");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState<{ title: string; text: string; art?: string } | null>(null);
  const [notification, setNotification] = useState(false);
  const [toast, setToast] = useState("");
  const [code, setCode] = useState("");
  const [gameOffset, setGameOffset] = useState(0);
  const slotTrackRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLElement>(null);
  // Persist sound settings and apply them to any media elements on the page
  useEffect(() => {
    localStorage.setItem("2lose-volume", String(volume));
    localStorage.setItem("2lose-muted", muted ? "1" : "0");
    document.querySelectorAll<HTMLMediaElement>("audio, video").forEach((el) => {
      el.volume = volume / 100;
      el.muted = muted || volume === 0;
    });
  }, [volume, muted]);
  useEffect(() => {
    if (!modal) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = modalRef.current;
    const focusable = () =>
      Array.from(
        dialog?.querySelectorAll<HTMLElement>("button, a[href], input, [tabindex='0']") ?? [],
      );
    focusable()[0]?.focus();
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const elements = focusable();
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", trapFocus);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", trapFocus);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [modal]);
  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModal(null);
        setSearchOpen(false);
        setQuery("");
        setNotification(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const showPromo = (title: string, text: string) => setModal({ title, text });
  const toggleSearch = () => {
    setSearchOpen(!searchOpen);
    setQuery("");
    setGameOffset(0);
  };
  const filteredGames = games.filter((game) =>
    game.name.toLowerCase().includes(query.toLowerCase()),
  );
  const offset = gameOffset % (filteredGames.length || 1);
  const visibleGames = [...filteredGames.slice(offset), ...filteredGames.slice(0, offset)];
  const filteredBets =
    activity === "High Rollers"
      ? bets.filter((b) => b.bet >= 100)
      : activity === "Best Wins"
        ? bets.filter((b) => b.multiplier >= 2.4).sort((a, b) => b.payout - a.payout)
        : bets;
  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "is-expanded" : ""}`} aria-label="Product navigation">
        <button
          className="rail-brand"
          aria-label="2lose home"
          onClick={() => {
            setSide("Casino");
            setTab("Main");
          }}
        >
          <span className="brand-orb" aria-hidden="true" />
        </button>
        <div className="rail-search-frame">
          <button className="rail-menu" aria-label="Search games" onClick={toggleSearch}>
            <Icon name="search" size={12} />
          </button>
        </div>
        <div className="rail-toggle-slot">
          <button
            className="rail-toggle"
            aria-label={menuOpen ? "Close sidebar menu" : "Open sidebar menu"}
            aria-expanded={menuOpen}
            aria-controls="sidebar-products"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name="double-chevron" size={9} />
          </button>
        </div>
        <nav className="rail-products" id="sidebar-products" aria-label="Products">
          {(
            [
              { label: "Casino", icon: "casino" },
              { label: "Sports", icon: "sports" },
              { label: "Instant games", icon: "lightning" },
              { label: "Tournaments", icon: "people" },
              { label: "Rewards", icon: "box" },
            ] as { label: string; icon: IconName }[]
          ).map((item) => (
            <button
              key={item.label}
              className={`rail-button ${side === item.label ? "selected" : ""}`}
              aria-label={item.label}
              aria-pressed={side === item.label}
              data-tooltip={item.label}
              onClick={() => {
                setSide(item.label);
                if (item.label !== "Casino") setToast(`${item.label} selected`);
              }}
            >
              <span className="rail-glyph">
                {item.label === "Casino" ? (
                  <img className="rail-chest" src={asset("art/loot-chest-2.png")} alt="" />
                ) : (
                  <Icon name={item.icon} size={16} />
                )}
                {item.label === "Rewards" && <span className="rewards-dot" aria-hidden="true" />}
              </span>
              <span className="rail-item-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="rail-bottom">
          <button
            className="rail-button"
            aria-label="Language: English"
            onClick={() => setToast("Language set to English")}
          >
            <img className="flag-icon" src={asset("icons/flag-en.svg")} alt="" />
            <span className="rail-item-label">English</span>
          </button>
          <div className="sound-control">
            <div className="sound-slider">
              <input
                type="range"
                min={0}
                max={100}
                value={muted ? 0 : volume}
                aria-label="Volume"
                style={{ "--fill": `${muted ? 0 : volume}%` } as React.CSSProperties}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setVolume(v);
                  setMuted(v === 0);
                }}
              />
            </div>
            <button
              className="rail-button"
              aria-label={muted || volume === 0 ? "Unmute sound" : "Mute sound"}
              aria-pressed={muted || volume === 0}
              onClick={() => {
                if (muted || volume === 0) {
                  if (volume === 0) setVolume(70);
                  setMuted(false);
                } else {
                  setMuted(true);
                }
              }}
            >
              <Icon
                name={
                  muted || volume === 0 ? "volume-mute" : volume < 50 ? "volume-low" : "volume-high"
                }
              />
              <span className="rail-item-label">Sound</span>
            </button>
          </div>
        </div>
      </aside>

      <header className="top-header">
        <div className="header-inner">
          <a
            className="wordmark"
            href="#"
            aria-label="2lose home"
            onClick={() => {
              setTab("Main");
              setQuery("");
            }}
          >
            <img src={asset("art/logo-2.png")} alt="" />
          </a>
          <nav className="header-tabs" aria-label="Main navigation">
            {(
              [
                { label: "Main", icon: "home" },
                { label: "Bonuses", icon: "header-gift" },
                { label: "Season Pass", icon: "header-cup" },
              ] as { label: string; icon: IconName }[]
            ).map((item) => (
              <button
                key={item.label}
                className={tab === item.label ? "active" : ""}
                aria-pressed={tab === item.label}
                onClick={() => {
                  setTab(item.label);
                }}
              >
                <span className="header-tab-icon">
                  <Icon name={item.icon} size={16} />
                  {item.label === "Bonuses" && <span className="new-dot" />}
                </span>
                {item.label}
              </button>
            ))}
          </nav>
          <div className="account">
            <div className="balance-box">
              <button
                className="balance"
                onClick={() =>
                  showPromo("Your balance", "Your available balance at a glance: 1,919.49.")
                }
              >
                <img className="coin" src={asset("art/coin-2.png")} alt="" />
                <strong>1,919.49</strong>
                <Icon name="chevron" size={11} />
              </button>
            </div>
            <button
              className="profile-avatar"
              aria-label={`Your profile, ${levelProgress}% toward the next level`}
              title={`${levelProgress}% toward the next level`}
              onClick={() =>
                showPromo("Make yourself at home", "Discover something new, explore the originals.")
              }
            >
              <img src={asset("art/blackjack.svg")} alt="" />
              <svg className="profile-progress" viewBox="0 0 40 40" aria-hidden="true">
                <path
                  className="profile-progress-track"
                  d="M20 1.25H31.75A7 7 0 0 1 38.75 8.25V31.75A7 7 0 0 1 31.75 38.75H8.25A7 7 0 0 1 1.25 31.75V8.25A7 7 0 0 1 8.25 1.25Z"
                />
                <path
                  className="profile-progress-fill"
                  d="M20 1.25H31.75A7 7 0 0 1 38.75 8.25V31.75A7 7 0 0 1 31.75 38.75H8.25A7 7 0 0 1 1.25 31.75V8.25A7 7 0 0 1 8.25 1.25Z"
                  pathLength="100"
                  strokeDasharray={`${levelProgress} ${100 - levelProgress}`}
                />
              </svg>
            </button>
            <button
              className="deposit-button"
              onClick={() =>
                showPromo("Deposit", "Payment options will appear here when available.")
              }
            >
              <Icon name="wallet" size={16} />
              Deposit
            </button>
            <div className="notification-wrap">
              <button
                className={`notification-button ${notification ? "is-open" : ""}`}
                aria-label="Notifications"
                aria-expanded={notification}
                onClick={() => setNotification(!notification)}
              >
                <Icon name="bell" size={19} />
                <i aria-hidden="true" />
              </button>
              {notification && (
                <div className="notification-panel">
                  <strong>You're all caught up</strong>
                  <p>Your next discovery is right here. Take a look around.</p>
                  <span>NOTIFICATIONS</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="content-panel">
        <main className="main-content">
          <section
            className="activity-strip"
            aria-label="Demo activity with illustrative stock portraits"
          >
            <div className="activity-actions">
              <div className="activity-action">
                <button
                  aria-label="Show casino games"
                  aria-pressed={side === "Casino"}
                  title="Casino games"
                  onClick={() => {
                    setSide("Casino");
                    setToast("Casino selected");
                  }}
                >
                  <Icon name="apps" size={16} />
                </button>
              </div>
              <div className="activity-action">
                <button
                  aria-label="Show instant games"
                  aria-pressed={side === "Instant games"}
                  title="Instant games"
                  onClick={() => {
                    setSide("Instant games");
                    setToast("Instant games selected");
                  }}
                >
                  <Icon name="lightning" size={16} />
                </button>
              </div>
            </div>
            <div className="player-track">
              {players.map((player) => (
                <div
                  className="player-card"
                  key={player.name}
                  title="Fictional demo profile · stock photo, not an actual player"
                >
                  <div className="player-art">
                    <img src={player.avatar} alt="" />
                  </div>
                  <div className="player-details">
                    <span>{player.name}</span>
                    <strong>
                      {player.amount}
                      <img className="tiny-coin" src={asset("art/coin-2.png")} alt="" />
                    </strong>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="promotions" aria-label="Promotions">
            <div
              className={`main-promo${"fullBleed" in promotion && promotion.fullBleed ? " has-full-bleed" : ""}`}
              aria-roledescription="carousel"
              aria-label="Featured promotions"
            >
              <img
                className={`cashback-artwork${"fullBleed" in promotion && promotion.fullBleed ? " full-bleed" : ""}`}
                src={promotion.image}
                alt={promotion.alt}
                width={285}
                height={178}
                fetchPriority="high"
              />
              <div className="cashback-copy">
                <h1 aria-live="polite" aria-atomic="true">
                  {promotion.heading[0]}
                  <br />
                  {promotion.heading[1]}
                </h1>
                <button
                  className="cashback-spin"
                  onClick={() => showPromo(promotion.title, promotion.description)}
                >
                  <Icon name={promotion.icon} size={14} />
                  {promotion.action}
                </button>
              </div>
              <div className="promotion-pagination-wrap">
                <div className="promotion-pagination" role="group" aria-label="Choose promotion">
                  {promotionSlides.map((item, index) => (
                    <button
                      key={item.name}
                      type="button"
                      className={promotionIndex === index ? "active" : ""}
                      aria-label={`Show ${item.name.toLowerCase()} promotion`}
                      aria-pressed={promotionIndex === index}
                      onClick={() => setPromotionIndex(index)}
                    >
                      <span className="promotion-indicator" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="small-promos">
              <div className="wheel-promo small-promo">
                <img
                  className="promo-background"
                  src={asset("art/wheel-banner.png")}
                  alt="Sculpted green daily prize wheel"
                />
                <div className="small-promo-copy">
                  <h2>Daily wheel</h2>
                  <p>Try your luck for free</p>
                  <button
                    className="cashback-spin"
                    onClick={() =>
                      showPromo(
                        "Daily wheel",
                        "A new day. A new spin. Check back for your next opportunity.",
                      )
                    }
                  >
                    Spin
                  </button>
                </div>
              </div>
              <div className="community-promo small-promo">
                <img
                  className="promo-background"
                  src={asset("art/community-banner.png")}
                  alt="Purple treasure chest and floating paper plane"
                />
                <div className="small-promo-copy">
                  <span className="community-kicker">Promo-codes & offers</span>
                  <h2>
                    <Icon name="plane" size={17} />
                    Telegram
                  </h2>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (code.trim()) {
                        setToast("Code not recognized. Check the code and try again.");
                      }
                    }}
                    className="promo-code"
                  >
                    <input
                      aria-label="Promo code"
                      placeholder="Enter the code"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      maxLength={24}
                      required
                    />
                    <button aria-label="Apply promo code" type="submit">
                      <Icon name="chevron" size={14} />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </section>

          <section className="slots-section" aria-labelledby="slots-title">
            <div className="section-heading">
              <h2 id="slots-title">
                <Icon name="slot-diamond" size={21} />
                Slots
              </h2>
              <div className="game-actions">
                <div className="game-arrow previous">
                  <button
                    className="subtle-icon"
                    aria-label="Previous slots"
                    onClick={() =>
                      slotTrackRef.current?.scrollBy({
                        left: -slotTrackRef.current.clientWidth * 0.8,
                        behavior: "smooth",
                      })
                    }
                  >
                    <Icon name="chevron" size={13} />
                  </button>
                </div>
                <div className="game-arrow">
                  <button
                    className="subtle-icon"
                    aria-label="Next slots"
                    onClick={() =>
                      slotTrackRef.current?.scrollBy({
                        left: slotTrackRef.current.clientWidth * 0.8,
                        behavior: "smooth",
                      })
                    }
                  >
                    <Icon name="chevron" size={13} />
                  </button>
                </div>
              </div>
            </div>
            <div className="slot-track" ref={slotTrackRef}>
              {slots.map((slot) => (
                <button
                  className="slot-tile"
                  key={slot.slug}
                  aria-label={`Open ${slot.name}`}
                  onClick={() =>
                    showPromo(
                      slot.name,
                      `${slot.name} preview. Game integration is not connected yet.`,
                    )
                  }
                >
                  <span className="slot-cover">
                    <img src={asset(`slots/${slot.slug}.png`)} alt="" />
                  </span>
                  <span className="slot-playing" title="Sample player count">
                    <i aria-hidden="true" />
                    <strong>{slot.playing}</strong> playing
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="games-section" aria-labelledby="games-title">
            {searchOpen && (
              <div className="game-search collection-search">
                <Icon name="search" size={14} />
                <input
                  ref={searchRef}
                  aria-label="Search games"
                  placeholder="Search games..."
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setGameOffset(0);
                  }}
                />
                <button
                  aria-label="Close search"
                  onClick={() => {
                    setSearchOpen(false);
                    setQuery("");
                  }}
                >
                  <Icon name="close" size={13} />
                </button>
              </div>
            )}
            <div className="section-heading">
              <h2 id="games-title">
                <Icon name="game-controller" size={21} />
                Games
              </h2>
              <div className="game-actions">
                <div className="game-arrow previous">
                  <button
                    className="subtle-icon"
                    aria-label="Previous games"
                    disabled={filteredGames.length < 2}
                    onClick={() =>
                      setGameOffset((offset + filteredGames.length - 1) % filteredGames.length)
                    }
                  >
                    <Icon name="chevron" size={13} />
                  </button>
                </div>
                <div className="game-arrow">
                  <button
                    className="subtle-icon"
                    aria-label="Next games"
                    disabled={filteredGames.length < 2}
                    onClick={() => setGameOffset((offset + 1) % filteredGames.length)}
                  >
                    <Icon name="chevron" size={13} />
                  </button>
                </div>
              </div>
            </div>
            <div className="game-grid">
              {visibleGames.map((game) => (
                <div className="game-tile" key={game.name}>
                  <button
                    className={`game-card game-${game.art}`}
                    aria-label={`Explore 2lose ${game.name}`}
                    onClick={() =>
                      setModal({
                        title: `2lose ${game.name}`,
                        text: game.description,
                        art: game.art,
                      })
                    }
                  >
                    <div className="game-title">
                      <span>2LOSE</span>
                      <h3>{game.name}</h3>
                    </div>
                    <div className="card-rays" />
                    <img
                      className={game.art === "cases" ? "game-art-cases" : undefined}
                      src={artSrc(game.art)}
                      alt={`Original 3D-style ${game.name.toLowerCase()} game artwork`}
                      loading="eager"
                    />
                    <span className="game-hover">
                      <span>Explore game</span>
                      <Icon name="arrow" size={17} />
                    </span>
                  </button>
                </div>
              ))}
            </div>
            {filteredGames.length === 0 && (
              <div className="no-games">No games match “{query}”. Try another search.</div>
            )}
          </section>

          <section className="bets-section" aria-label="Recent activity">
            <div className="bets-heading">
              <div className="bet-tabs" role="tablist" aria-label="Activity category">
                {["All Bets", "High Rollers", "Best Wins"].map((item) => (
                  <button
                    role="tab"
                    aria-selected={activity === item}
                    className={activity === item ? "active" : ""}
                    key={item}
                    onClick={() => setActivity(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <span className="demo-activity-label">
                Demo activity · stock photos, not actual players
              </span>
            </div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Game</th>
                    <th>User</th>
                    <th>Bet Amount</th>
                    <th>Multiplier</th>
                    <th>Payout</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBets.map((bet, i) => (
                    <tr key={`${bet.avatar}-${i}`}>
                      <td>
                        <span className="table-game">
                          <Icon
                            name={games.find((g) => g.name === bet.game)?.icon || "casino"}
                            size={16}
                          />
                          {bet.game}
                        </span>
                      </td>
                      <td>
                        <span className="table-user">
                          <span className="table-avatar">
                            <img src={players[bet.avatar].avatar} alt="" />
                          </span>
                          {players[bet.avatar].name}
                        </span>
                      </td>
                      <td>
                        <span className="amount">
                          {amountFormatter.format(bet.bet)}
                          <img className="tiny-coin" src={asset("art/coin-2.png")} alt="" />
                        </span>
                      </td>
                      <td className={`multiplier ${bet.multiplier ? "positive" : "muted"}`}>
                        ×{bet.multiplier.toFixed(2)}
                      </td>
                      <td>
                        <span className={`amount ${bet.payout ? "positive" : ""}`}>
                          {amountFormatter.format(bet.payout)}
                          <img className="tiny-coin" src={asset("art/coin-2.png")} alt="" />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <Footer
            onInfo={showPromo}
            onToast={setToast}
            onCategory={(label) => {
              if (games.some((g) => g.name === label)) {
                document
                  .getElementById("games-title")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              } else {
                setSide(label);
                setToast(`${label} selected`);
              }
            }}
          />
        </main>
      </div>

      {toast && (
        <div className="toast" role="status">
          <Icon name="shield" size={17} />
          {toast}
          <button aria-label="Dismiss message" onClick={() => setToast("")}>
            <Icon name="close" size={14} />
          </button>
        </div>
      )}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <section
            className="product-modal"
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            aria-describedby="modal-description"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              aria-label="Close dialog"
              onClick={() => setModal(null)}
            >
              <Icon name="close" />
            </button>
            {modal.art ? (
              <div className="modal-art">
                <img src={artSrc(modal.art)} alt="" />
              </div>
            ) : (
              <div className="modal-symbol">
                <Icon name="gift" size={30} />
              </div>
            )}
            <span className="eyebrow">THE 2LOSE EXPERIENCE</span>
            <h2 id="modal-title">{modal.title}</h2>
            <p id="modal-description">{modal.text}</p>
            <button className="modal-continue" onClick={() => setModal(null)}>
              Keep exploring
              <Icon name="arrow" size={16} />
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
