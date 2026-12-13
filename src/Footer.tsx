import { useState } from "react";
import type { ReactNode } from "react";

// Helper to get correct asset path with base URL for GitHub Pages
const baseUrl = import.meta.env.BASE_URL || "/";
const asset = (path: string) => `${baseUrl}${path.replace(/^\//, "")}`;

type FooterProps = {
  onInfo: (title: string, text: string) => void;
  onToast: (text: string) => void;
  onCategory: (label: string) => void;
};

const iconProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
} as const;

const socials: { label: string; path: string }[] = [
  {
    label: "WhatsApp",
    path: "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 2a8 8 0 1 1-4.2 14.800l-.4-.2-2.600.7.700-2.500-.3-.4A8 8 0 0 1 12 4Zm-3.300 3.600c-.3 0-.6.1-.9.500-.3.400-1 1-1 2.400s1 2.800 1.200 3c.1.200 2 3.200 5 4.400 2.400 1 2.900.8 3.400.7.500-.1 1.700-.7 1.900-1.400.2-.7.200-1.200.2-1.400-.1-.1-.3-.2-.6-.4l-2-.9c-.3-.1-.5-.1-.7.100l-.9 1.100c-.1.200-.3.200-.6.100-.3-.1-1.100-.4-2.100-1.300-.8-.7-1.300-1.500-1.500-1.800-.1-.3 0-.4.100-.5l.4-.5.300-.4c.1-.2.100-.3 0-.5l-.9-2.200c-.2-.5-.5-.5-.7-.5h-.5Z",
  },
  {
    label: "Telegram",
    path: "M21.500 3.500 2.800 10.700c-.8.300-.8 1.300 0 1.600l4.600 1.500 1.800 5.600c.2.600 1 .8 1.400.3l2.600-2.600 4.600 3.400c.6.400 1.400.1 1.600-.6L23 4.700c.2-.8-.6-1.500-1.500-1.200ZM9.200 13.200l8.300-5.200-6.400 6.500-.3 3-1.600-4.300Z",
  },
  {
    label: "Instagram",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.500a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9Zm0 2a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5Zm5.200-3.200a1.100 1.100 0 1 1 0 2.200 1.100 1.100 0 0 1 0-2.200Z",
  },
  {
    label: "Facebook",
    path: "M14 8V6.200c0-.8.200-1.200 1.400-1.200H17V2h-2.600C11.300 2 10 3.700 10 6v2H8v3h2v11h4V11h2.800l.4-3H14Z",
  },
  {
    label: "X",
    path: "M17.800 3h3.100l-6.800 7.700L22 21h-6.200l-4.900-6.300L5.300 21H2.200l7.300-8.300L2 3h6.400l4.400 5.800L17.800 3Zm-1.100 16.200h1.700L7.400 4.700H5.600l11.100 14.500Z",
  },
  {
    label: "Pinterest",
    path: "M12 2a10 10 0 0 0-3.600 19.300c-.1-.8-.2-2 0-2.900l1.200-5s-.3-.6-.3-1.500c0-1.400.8-2.400 1.800-2.400.9 0 1.300.6 1.300 1.400 0 .9-.5 2.100-.8 3.300-.2 1 .5 1.800 1.500 1.800 1.800 0 3.200-1.900 3.200-4.600 0-2.400-1.700-4.100-4.200-4.100-2.900 0-4.600 2.200-4.600 4.400 0 .9.300 1.800.8 2.300.1.100.1.200.1.300l-.3 1.200c0 .2-.2.200-.4.100-1.300-.6-2.100-2.500-2.100-4 0-3.300 2.400-6.400 7-6.400 3.700 0 6.500 2.600 6.500 6.100 0 3.600-2.300 6.500-5.500 6.500-1.100 0-2.100-.6-2.400-1.200l-.7 2.500c-.2.900-.9 2.100-1.300 2.800A10 10 0 1 0 12 2Z",
  },
  {
    label: "Threads",
    path: "M12 2C6.500 2 3 5.600 3 12s3.500 10 9 10c4.400 0 7-2 7-5 0-2.200-1.600-3.700-4-4.100.2-2.300-.9-4-3.200-4.100-1.500 0-2.700.7-3.300 1.700l1.600 1c.4-.6 1-.9 1.700-.9 1 0 1.600.6 1.700 1.500-.6-.1-1.300-.2-2-.1-2 .1-3.300 1.300-3.200 2.900.1 1.600 1.500 2.700 3.500 2.600 2.200-.1 3.400-1.500 3.700-3.500 1.200.5 1.800 1.300 1.800 2.400 0 1.800-1.900 3.100-5 3.100-4 0-6.700-2.500-6.700-7.900S8 4 12 4c2.800 0 4.700 1.200 5.600 3.400l1.900-.7C18.400 3.800 15.800 2 12 2Zm-.3 11.100c.6 0 1.300 0 1.900.2-.2 1.300-.8 2-1.900 2-.9.100-1.500-.4-1.500-1 0-.8.700-1.200 1.500-1.200Z",
  },
  {
    label: "Discord",
    path: "M19.600 5.200A16.500 16.500 0 0 0 15.500 4l-.5 1a15 15 0 0 0-4 0L10.500 4a16.500 16.500 0 0 0-4.100 1.200C3.800 9 3.100 12.700 3.400 16.400A16.600 16.600 0 0 0 8.400 19l1-1.600c-.6-.2-1.100-.5-1.600-.8l.4-.3c3 1.400 6.600 1.400 9.600 0l.4.300c-.5.300-1 .6-1.600.8l1 1.600a16.600 16.600 0 0 0 5-2.600c.4-4.300-.7-8-2.900-11.200ZM9.500 14.100c-.9 0-1.600-.8-1.600-1.800s.7-1.800 1.600-1.800 1.600.8 1.600 1.800-.7 1.800-1.600 1.800Zm5 0c-.9 0-1.600-.8-1.600-1.800s.7-1.800 1.600-1.800 1.600.8 1.600 1.800-.7 1.800-1.600 1.800Z",
  },
];

const informationLinks = ["Rules", "Promotions", "Help center", "Responsible play"];
const categoryColumns = [
  ["Casino", "Sports", "Tournaments", "Rewards"],
  ["Cases", "Crash", "Mines", "Dice"],
];

const infoText: Record<string, string> = {
  Rules:
    "Play fair, keep your account to yourself, and be 18 or older. Full game rules are shown inside each game.",
  Promotions:
    "Daily wheel spins, cashback and promo codes are waiting on the main page. Check back every day for new offers.",
  "Help center":
    "Looking for something? Search the game collection, browse promotions, or use the activity tabs to explore recent results.",
  "Responsible play":
    "Keep play balanced. Set your own limits, take regular breaks, and never spend more than you can afford to lose.",
};

function Card({
  title,
  badge,
  note,
  icon,
  action,
  onClick,
}: {
  title: ReactNode;
  badge?: string;
  note: string;
  icon: ReactNode;
  action: string;
  onClick: () => void;
}) {
  return (
    <div className="footer-card">
      <div className="footer-card-top">
        <div className="footer-card-copy">
          <h3>
            {title}
            {badge && <span className="footer-badge">{badge}</span>}
          </h3>
          <p>{note}</p>
        </div>
        <span className="footer-card-icon">{icon}</span>
      </div>
      <button className="footer-card-button" onClick={onClick}>
        {action}
      </button>
    </div>
  );
}

export default function Footer({ onInfo, onToast, onCategory }: FooterProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <footer className="site-footer">
      <section className="footer-about" aria-labelledby="footer-title">
        <h2 id="footer-title">2lose Online Casino, Cases &amp; Sports Betting</h2>
        <div className={`footer-about-text ${expanded ? "is-open" : ""}`}>
          <div className="footer-about-inner">
            <p>
              <strong>2lose is a gaming platform</strong> that brings original games, case openings
              and sports betting together in one place, all on a single balance.
            </p>
            <p>
              Originals like Crash, Mines, Dice and Blackjack sit next to Cases and Upgrade, while
              Sports, Instant games, Tournaments and Rewards are always one click away in the
              sidebar.
            </p>
            <p>
              Top up once and move from a case opening to Crash or a live bet without extra steps.
              Please play responsibly: set your limits, take regular breaks, and never wager more
              than you can afford to lose. 18+ only.
            </p>
          </div>
        </div>
        <button
          className="footer-more"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show less" : "Read more"}
          <svg {...iconProps} width={12} height={12} className="footer-more-chevron">
            <path d="m4 8 8 8 8-8-2-2-6 6-6-6-2 2Z" />
          </svg>
        </button>
      </section>

      <div className="footer-brandbar">
        <img src={asset("art/logo-2.png")} alt="2lose" className="footer-logo" />
        <span className="footer-rule" aria-hidden="true" />
        <button
          className="footer-square"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <svg {...iconProps}>
            <path d="M5 3h14v2.500H5V3Zm7 4.500 8 8-1.800 1.800-4.900-4.900V21h-2.600v-8.600l-4.900 4.900L4 15.500l8-8Z" />
          </svg>
        </button>
      </div>

      <div className="footer-cards">
        <Card
          title={
            <>
              Get the 2lose app
              <br />
              on your phone
            </>
          }
          note="Available for Android and iOS"
          icon={<img src={asset("art/logo-2.png")} alt="" />}
          action="Install"
          onClick={() => onToast("The mobile app is coming soon.")}
        />
        <Card
          title="Support"
          badge="24/7"
          note="Contact us if you still have questions"
          icon={
            <svg {...iconProps} width={20} height={20}>
              <path d="M12 3c5 0 9 3.400 9 7.700 0 4.200-4 7.600-9 7.600-.9 0-1.700-.1-2.500-.3L5 21v-4.300C3.300 15.300 3 13.100 3 10.700 3 6.400 7 3 12 3Z" />
            </svg>
          }
          action="Contact support"
          onClick={() =>
            onInfo(
              "We're here to help",
              "Our support team is online around the clock. Write to support@2lose.com and we will get back to you as soon as possible.",
            )
          }
        />
      </div>

      <div className="footer-links">
        <div className="footer-columns">
          <nav className="footer-col" aria-label="Information">
            <h3>Information</h3>
            {informationLinks.map((label) => (
              <button key={label} onClick={() => onInfo(label, infoText[label])}>
                {label}
              </button>
            ))}
          </nav>
          <div className="footer-col-group">
            <h3>Categories</h3>
            <div className="footer-col-pair">
              {categoryColumns.map((column, i) => (
                <nav className="footer-col" key={i} aria-label={`Categories ${i + 1}`}>
                  {column.map((label) => (
                    <button key={label} onClick={() => onCategory(label)}>
                      {label}
                    </button>
                  ))}
                </nav>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-contact">
          <button
            className="footer-contact-row"
            onClick={() =>
              onInfo(
                "Partner program",
                "Bring your audience to 2lose and earn rewards for every active player. Find out more at 2lose.com/partners.",
              )
            }
          >
            <span>
              <small>Partner program</small>
              <strong>2lose.com/partners</strong>
            </span>
            <svg {...iconProps} width={14} height={14}>
              <path d="M14 3h7v7h-2V6.400l-8.300 8.300-1.400-1.400L17.600 5H14V3ZM5 5h6v2H5v12h12v-6h2v8H3V5h2Z" />
            </svg>
          </button>
          <button
            className="footer-contact-row"
            onClick={() =>
              onInfo(
                "Commercial offers",
                "Partnerships and advertising proposals are welcome. Write to business@2lose.com.",
              )
            }
          >
            <span>
              <small>Commercial offers</small>
              <strong>business@2lose.com</strong>
            </span>
            <svg {...iconProps} width={14} height={14}>
              <path d="M3 4h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H8l-4 3v-3H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm15 5h3a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-1v3l-4-3h-5v-3h7V9Z" />
            </svg>
          </button>
        </div>
      </div>

      <div className="footer-social-row">
        <div className="footer-socials">
          {socials.map((item) => (
            <button
              key={item.label}
              aria-label={item.label}
              onClick={() => onToast(`${item.label} page is coming soon.`)}
            >
              <svg {...iconProps}>
                <path d={item.path} fillRule="evenodd" />
              </svg>
            </button>
          ))}
        </div>
      </div>

      <div className="footer-legal">
        <span>© {new Date().getFullYear()} 2lose.</span>
        <span className="footer-age">18+</span>
      </div>
    </footer>
  );
}
