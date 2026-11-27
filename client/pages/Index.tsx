import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  MapPin,
  Search,
  Sparkles,
} from "lucide-react";

type Category = "Markets" | "Light trails" | "Family fun";
type Event = {
  name: string;
  city: string;
  region: string;
  dates: string;
  category: Category;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  note?: string;
};

const events: Event[] = [
  {
    name: "Bath Christmas Market",
    city: "Bath",
    region: "South West England",
    dates: "26 Nov – 13 Dec 2026",
    category: "Markets",
    description:
      "A cosy, independent market tucked between Bath’s honey-coloured Georgian streets.",
    image:
      "https://images.pexels.com/photos/37919820/pexels-photo-37919820.jpeg?auto=compress&cs=tinysrgb&w=1000",
    imageAlt: "Pulteney Bridge and Georgian architecture in Bath",
    href: "https://www.visitbath.co.uk/whats-on/bath-christmas-market-p2988783",
  },
  {
    name: "Edinburgh’s Christmas",
    city: "Edinburgh",
    region: "Scotland",
    dates: "14 Nov 2026 – 3 Jan 2027",
    category: "Family fun",
    description:
      "Festive gardens, a traditional market and fairground favourites beneath the Castle.",
    image:
      "https://images.pexels.com/photos/29957517/pexels-photo-29957517.jpeg?auto=compress&cs=tinysrgb&w=1000",
    imageAlt: "A glowing festive street display after dark",
    href: "https://edwinterfest.com/",
    note: "Selected attractions; check event listings",
  },
  {
    name: "Hyde Park Winter Wonderland",
    city: "London",
    region: "London",
    dates: "19 Nov 2026 – 3 Jan 2027",
    category: "Family fun",
    description:
      "A big-hearted winter fair with ice skating, live shows, rides and a Bavarian village.",
    image:
      "https://images.pexels.com/photos/11920356/pexels-photo-11920356.jpeg?auto=compress&cs=tinysrgb&w=1000",
    imageAlt: "A carousel and fairground lights glowing at night",
    href: "https://hydeparkwinterwonderland.com/",
    note: "Closed 25 December",
  },
  {
    name: "Birmingham’s Frankfurt Christmas Market",
    city: "Birmingham",
    region: "West Midlands",
    dates: "5 Nov – 24 Dec 2026",
    category: "Markets",
    description:
      "German-inspired gifts, handmade decorations and warming street food in the city centre.",
    image:
      "https://images.pexels.com/photos/29730952/pexels-photo-29730952.jpeg?auto=compress&cs=tinysrgb&w=1000",
    imageAlt: "A traditional Christmas market illuminated at dusk",
    href: "https://thebfcm.co.uk/",
  },
  {
    name: "Christmas at Kew",
    city: "Richmond",
    region: "Greater London",
    dates: "13 Nov 2026 – 3 Jan 2027",
    category: "Light trails",
    description:
      "Follow a sparkling after-dark trail through Kew’s gardens, with seasonal stops along the way.",
    image:
      "https://images.pexels.com/photos/15758750/pexels-photo-15758750.jpeg?auto=compress&cs=tinysrgb&w=1000",
    imageAlt: "Colourful lights illuminating a Christmas tree at night",
    href: "https://www.kew.org/kew-gardens/whats-on/christmas",
    note: "Selected dates; closed 25 December",
  },
  {
    name: "Manchester Christmas Markets",
    city: "Manchester",
    region: "North West England",
    dates: "6 Nov – 22 Dec 2026",
    category: "Markets",
    description:
      "A city-wide winter wander across Manchester’s squares, filled with food, gifts and lights.",
    image:
      "https://images.pexels.com/photos/35331880/pexels-photo-35331880.jpeg?auto=compress&cs=tinysrgb&w=1000",
    imageAlt: "Christmas market stalls and festive lights after dark",
    href: "https://www.manchester.gov.uk/christmas/christmasmarkets",
  },
];

const categories = ["All events", "Markets", "Light trails", "Family fun"] as const;
type Filter = (typeof categories)[number];

export default function Index() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Filter>("All events");

  const visibleEvents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return events.filter((event) => {
      const matchesCategory =
        selectedCategory === "All events" || event.category === selectedCategory;
      const searchableText =
        `${event.name} ${event.city} ${event.region} ${event.category}`.toLowerCase();
      return matchesCategory && searchableText.includes(normalizedQuery);
    });
  }, [query, selectedCategory]);

  const scrollToEvents = () => {
    document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="site-header">
        <div className="site-header-inner">
          <button
            className="brand-mark"
            type="button"
            aria-label="Winter Postcard home"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <span className="brand-icon"><Sparkles size={17} strokeWidth={1.8} /></span>
            <span>WINTER<span className="brand-dot">.</span>POSTCARD</span>
          </button>
          <nav className="header-nav" aria-label="Main navigation">
            <button type="button" onClick={scrollToEvents}>The December edit</button>
            <span className="header-divider" />
            <span className="header-location"><MapPin size={14} /> United Kingdom</span>
          </nav>
          <button className="header-date" type="button" onClick={scrollToEvents}>
            DECEMBER 2026 <ChevronDown size={14} />
          </button>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-sparkle"><Sparkles size={13} /></span> A LITTLE SEASONAL INSPIRATION</div>
            <h1>Make December<br />a little more <em>magical.</em></h1>
            <p className="hero-description">
              From twinkling city markets to after-dark garden trails, find your kind of festive in the UK.
            </p>
            <button className="hero-cta" type="button" onClick={scrollToEvents}>
              Explore the events <ArrowDown size={16} />
            </button>
            <div className="hero-footnote"><span className="hero-footnote-line" /> SIX WINTER DAYS OUT, CURATED FOR YOU</div>
          </div>
          <div className="hero-visual">
            <img
              src="https://images.pexels.com/photos/35331880/pexels-photo-35331880.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Festive market lights glowing after dark"
            />
            <div className="hero-image-shade" />
            <div className="hero-image-topline"><span>THE UK, AFTER DARK</span><span>01 / 06</span></div>
            <div className="hero-image-caption">
              <span className="caption-kicker">YOUR WINTER FIELD GUIDE</span>
              <strong>Good things<br />glow in December.</strong>
              <span className="caption-location"><MapPin size={13} /> Six places to start</span>
            </div>
            <div className="hero-stamp" aria-hidden="true"><span>DEC</span><strong>26</strong><span>°</span></div>
          </div>
        </div>
        <div className="hero-bottom-rule"><span /> A SEASON TO LOOK FORWARD TO</div>
      </section>

      <section className="events-section" id="events">
        <div className="events-heading-row">
          <div>
            <div className="section-kicker"><span /> THE WINTER EDIT · NO. 01</div>
            <h2>Festive plans,<br /><em>sorted.</em></h2>
          </div>
          <p className="section-intro">
            Six lovely reasons to wrap up warm. Save a date, pick a city, and let the lights lead the way.
          </p>
          <div className="event-count"><strong>{visibleEvents.length.toString().padStart(2, "0")}</strong><span>EVENTS<br />TO EXPLORE</span></div>
        </div>

        <div className="event-controls">
          <div className="filter-list" role="group" aria-label="Filter events by type">
            {categories.map((category) => (
              <button
                className={`filter-chip${selectedCategory === category ? " is-active" : ""}`}
                key={category}
                type="button"
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {selectedCategory === category && <Check size={13} />}
                {category}
              </button>
            ))}
          </div>
          <label className="search-field">
            <Search size={17} aria-hidden="true" />
            <input
              aria-label="Search events or cities"
              placeholder="Search events or cities"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <span className="search-shortcut">⌕</span>
          </label>
        </div>

        {visibleEvents.length > 0 ? (
          <div className="event-grid">
            {visibleEvents.map((event, index) => (
              <article className="event-card" key={event.name}>
                <div className="event-image-wrap">
                  <img className="event-image" src={event.image} alt={event.imageAlt} loading="lazy" />
                  <span className="event-category">{event.category}</span>
                  <span className="event-index">0{index + 1}</span>
                </div>
                <div className="event-card-content">
                  <div className="event-location"><MapPin size={13} /> {event.city}<span>·</span>{event.region}</div>
                  <h3>{event.name}</h3>
                  <p className="event-description">{event.description}</p>
                  <div className="event-date-row">
                    <CalendarDays size={15} />
                    <span>{event.dates}</span>
                  </div>
                  {event.note && <div className="event-note"><Clock3 size={12} /> {event.note}</div>}
                  <a className="event-link" href={event.href} target="_blank" rel="noreferrer">
                    Event details <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon"><Search size={20} /></div>
            <h3>No events found just yet</h3>
            <p>Try another city or choose a different kind of festive outing.</p>
            <button type="button" onClick={() => { setQuery(""); setSelectedCategory("All events"); }}>
              Clear filters
            </button>
          </div>
        )}

        <div className="dates-note">
          <span className="dates-note-icon"><CalendarDays size={17} /></span>
          <p><strong>A note on dates</strong><span>Some events begin in November or continue into January. Dates and opening days can change, so check the organiser’s website before you travel.</span></p>
          <Sparkles className="dates-note-sparkle" size={23} />
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <button className="brand-mark footer-brand" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <span className="brand-icon"><Sparkles size={15} strokeWidth={1.8} /></span>
            <span>WINTER<span className="brand-dot">.</span>POSTCARD</span>
          </button>
          <span className="footer-line" />
          <p>Made for the most wonderful time of the year.</p>
          <span className="footer-year">UK · 2026</span>
        </div>
      </footer>
    </main>
  );
}
