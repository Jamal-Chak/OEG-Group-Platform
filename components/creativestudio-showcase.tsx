"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowIcon } from "./icons";

type PortfolioCategory =
  | "All"
  | "Product Advertising"
  | "Food and Beverage"
  | "Fashion and Lifestyle"
  | "Technology and Fintech"
  | "Corporate and Industrial"
  | "Social Media Campaigns";

type PortfolioItem = {
  id: string;
  category: Exclude<PortfolioCategory, "All">;
  brand: string;
  title: string;
  format: string;
  accent: string;
  aspect: "portrait" | "landscape" | "square";
  imageSrc: string;
  imageAlt: string;
  description: string;
  deliverables: string[];
  mockupFrame?: "smartphone" | "laptop" | "billboard";
};

const categories: PortfolioCategory[] = [
  "All",
  "Product Advertising",
  "Food and Beverage",
  "Fashion and Lifestyle",
  "Technology and Fintech",
  "Corporate and Industrial",
  "Social Media Campaigns",
];

const portfolioItems: PortfolioItem[] = [
  {
    id: "veloura-poster",
    category: "Product Advertising",
    brand: "VELOURA",
    title: "Obsidian Botanicals — Main Campaign Poster",
    format: "Key Visual & Print Poster",
    accent: "#7c3aed",
    aspect: "portrait",
    imageSrc: "/images/creative-studio/veloura-perfume-poster.jpg",
    imageAlt:
      "VELOURA luxury perfume bottle advertisement on obsidian stone with electric purple and gold lighting",
    description:
      "Sculptural product art direction pairing dark obsidian textures with electric purple and champagne light beams for a luxury fragrance launch.",
    deliverables: ["Hero Key Visual", "Print Poster", "Digital Display"],
  },
  {
    id: "kuro-coffee",
    category: "Food and Beverage",
    brand: "KURO ROASTERY",
    title: "Zero-Decaf Attitude — Specialty Coffee Campaign",
    format: "Product & Packaging Visual",
    accent: "#ff5500",
    aspect: "square",
    imageSrc: "/images/creative-studio/kuro-coffee-cup.jpg",
    imageAlt:
      "KURO matte black takeaway coffee cup with vivid orange typography and floating roasted coffee beans",
    description:
      "High-energy beverage photography combining matte black cup branding, vivid orange contrast, and suspended roasted beans for cafe and retail promos.",
    deliverables: ["Cup Mockup", "Storefront Poster", "Social Ad"],
  },
  {
    id: "stratum-editorial",
    category: "Fashion and Lifestyle",
    brand: "STRATUM",
    title: "Concrete Signal — Autumn Outerwear Editorial",
    format: "Editorial Campaign Poster",
    accent: "#2563eb",
    aspect: "portrait",
    imageSrc: "/images/creative-studio/stratum-fashion-editorial.jpg",
    imageAlt:
      "STRATUM streetwear fashion editorial showing model in oversized cobalt blue and white technical jacket",
    description:
      "Clean architectural fashion photography driven by cobalt blue key lighting and crisp white contrast for seasonal lookbooks and street posters.",
    deliverables: ["Lookbook Cover", "Fashion Poster", "Story Reel"],
  },
  {
    id: "social-carousel",
    category: "Social Media Campaigns",
    brand: "MULTI-BRAND SOCIAL",
    title: "Thumb-Stop Carousel & Multi-Format Suite",
    format: "Instagram Carousel & Feed",
    accent: "#ec4899",
    aspect: "landscape",
    imageSrc: "/images/creative-studio/social-carousel-campaign.jpg",
    imageAlt:
      "Three floating Instagram promotional design cards in hot pink, lime green, and electric purple",
    description:
      "Coordinated square and vertical social ad cards engineered for feed consistency, product highlights, and high-contrast promotional hooks.",
    deliverables: ["1:1 Carousel", "9:16 Story", "Ad Copy Hooks"],
  },
  {
    id: "veloura-packaging",
    category: "Product Advertising",
    brand: "VELOURA",
    title: "Rigid Box & Serum Packaging System",
    format: "3D Packaging Presentation",
    accent: "#7c3aed",
    aspect: "square",
    imageSrc: "/images/creative-studio/veloura-packaging-mockup.jpg",
    imageAlt:
      "VELOURA matte black serum bottle and luxury rigid packaging boxes with electric purple accents",
    description:
      "Tactile luxury packaging mockup uniting frosted glass bottles, matte black rigid boxes, and electric purple foil accents on a minimalist plinth.",
    deliverables: ["Packaging Design", "E-Commerce Hero", "Retail Display"],
  },
  {
    id: "stratum-merch",
    category: "Fashion and Lifestyle",
    brand: "STRATUM",
    title: "Heavyweight Merch & Studio Tote Drop",
    format: "Merchandise Flat-Lay",
    accent: "#84cc16",
    aspect: "square",
    imageSrc: "/images/creative-studio/stratum-merch-hoodie.jpg",
    imageAlt:
      "STRATUM Studio black hoodie and canvas tote bag flat-lay with bold lime green typography",
    description:
      "Bold lime green typographic apparel graphics presented in a crisp concrete studio flat-lay for limited-edition brand drops.",
    deliverables: ["Apparel Graphics", "Merch Mockups", "Launch Post"],
  },
  {
    id: "fintech-device",
    category: "Technology and Fintech",
    brand: "TWINE CAPITAL CONCEPT",
    title: "Clarity In Motion — Fintech Platform Ad",
    format: "Laptop & Digital Product Mockup",
    accent: "#2563eb",
    aspect: "landscape",
    imageSrc: "/images/twinecapital-dashboard-preview.png",
    imageAlt:
      "Financial technology dashboard displayed inside a clean studio laptop advertising mockup",
    description:
      "Transforming complex financial software interfaces into crisp, commercial-ready laptop advertising mockups for B2B SaaS campaigns.",
    deliverables: ["Product Mockup", "LinkedIn Ad", "Launch Deck"],
    mockupFrame: "laptop",
  },
  {
    id: "industrial-b2b",
    category: "Corporate and Industrial",
    brand: "MINERALLINK CONCEPT",
    title: "Precision Supply — Industrial B2B Campaign",
    format: "Corporate & Industrial Display",
    accent: "#ff5500",
    aspect: "landscape",
    imageSrc: "/images/minerallink-dashboard-preview.png",
    imageAlt:
      "Industrial B2B trading and sourcing platform showcased in a corporate campaign display",
    description:
      "Authoritative B2B campaign framing designed for heavy industry, logistics, and enterprise operations seeking modern market credibility.",
    deliverables: ["B2B Brochure", "Trade Banner", "Pitch Visuals"],
    mockupFrame: "billboard",
  },
  {
    id: "social-story-phone",
    category: "Social Media Campaigns",
    brand: "KURO ROASTERY",
    title: "Mobile-First Story & Reel Placement",
    format: "9:16 Smartphone Ad Mockup",
    accent: "#ec4899",
    aspect: "portrait",
    imageSrc: "/images/creative-studio/kuro-coffee-cup.jpg",
    imageAlt:
      "KURO coffee promotional story advertisement displayed inside a realistic smartphone mockup",
    description:
      "Realistic vertical smartphone ad presentation showing how brand visuals translate into native Instagram Stories and TikTok reels.",
    deliverables: ["9:16 Story Ad", "Motion Cutdown", "CTA Overlay"],
    mockupFrame: "smartphone",
  },
];

const featuredFormats = [
  {
    id: "poster",
    label: "01 · Main Poster",
    title: "Hero Key Visual",
    caption:
      "Dramatic obsidian & electric purple studio lighting built to anchor print, flagship digital banners, and launch announcements.",
    image: "/images/creative-studio/veloura-perfume-poster.jpg",
    alt: "VELOURA main promotional poster",
    frame: "poster" as const,
  },
  {
    id: "packaging",
    label: "02 · Packaging",
    title: "Product & Box System",
    caption:
      "Cohesive tactile packaging mockups translating the exact campaign palette onto serum bottles and rigid retail boxes.",
    image: "/images/creative-studio/veloura-packaging-mockup.jpg",
    alt: "VELOURA packaging mockup",
    frame: "packaging" as const,
  },
  {
    id: "smartphone",
    label: "03 · Social Story",
    title: "9:16 Smartphone Ad",
    caption:
      "Mobile-first vertical adaptation with high-contrast typography and tap-ready call-to-action placement for Instagram & TikTok.",
    image: "/images/creative-studio/veloura-perfume-poster.jpg",
    alt: "VELOURA smartphone story advertisement",
    frame: "smartphone" as const,
  },
  {
    id: "billboard",
    label: "04 · Out-of-Home",
    title: "Urban Digital Billboard",
    caption:
      "Widescreen architectural display adaptation engineered for high-visibility city plazas and commercial digital screens.",
    image: "/images/creative-studio/veloura-perfume-poster.jpg",
    alt: "VELOURA digital billboard presentation",
    frame: "billboard" as const,
  },
];

const services = [
  {
    number: "01",
    title: "Advertising Design",
    accent: "#7c3aed",
    image: "/images/creative-studio/veloura-perfume-poster.jpg",
    description:
      "Promotional posters, product advertisements, digital advertising creatives and campaign artwork built to command attention.",
  },
  {
    number: "02",
    title: "Promotional Videos",
    accent: "#ff5500",
    image: "/images/creative-studio/kuro-coffee-cup.jpg",
    description:
      "Short-form advertising videos, promotional reels, product videos and kinetic social media video content.",
  },
  {
    number: "03",
    title: "Brand Identity",
    accent: "#2563eb",
    image: "/images/creative-studio/veloura-packaging-mockup.jpg",
    description:
      "Logo concepts, brand visuals, colour systems, promotional identity and branded collateral that elevate market presence.",
  },
  {
    number: "04",
    title: "Social Media Content",
    accent: "#ec4899",
    image: "/images/creative-studio/social-carousel-campaign.jpg",
    description:
      "Social media graphics, promotional posts, vertical stories, campaign content and reusable branded templates.",
  },
  {
    number: "05",
    title: "Product & Commercial Advertising",
    accent: "#84cc16",
    image: "/images/creative-studio/stratum-merch-hoodie.jpg",
    description:
      "Creative campaigns that help businesses showcase physical products, digital services and commercial offerings with clarity.",
  },
  {
    number: "06",
    title: "Creative Campaign Development",
    accent: "#2563eb",
    image: "/images/creative-studio/stratum-fashion-editorial.jpg",
    description:
      "Developing cohesive visual concepts and coordinated advertising materials across print, social, web and digital displays.",
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Brief & Commercial Goal",
    description:
      "Share your product, offer, target audience and platforms. We align on what needs to stand out and why.",
  },
  {
    step: "02",
    title: "Creative Direction & Hooks",
    description:
      "We develop the visual angle, colour direction, headline hooks and campaign concept tailored to your market.",
  },
  {
    step: "03",
    title: "Design, Motion & Mockups",
    description:
      "Our studio produces the promotional posters, social creatives, product visuals and short-form video reels.",
  },
  {
    step: "04",
    title: "Multi-Format Delivery",
    description:
      "Receive export-ready assets formatted for Instagram, TikTok, LinkedIn, web banners and print.",
  },
];

const packages = [
  {
    name: "STARTER",
    price: "R450",
    subtitle: "Introductory service package",
    accent: "#2563eb",
    description:
      "Ideal for quick promotions, product announcements and clean social media visuals.",
    deliverables: [
      "3 custom promotional designs",
      "Formatted for feed & story placements",
      "Commercial typography & colour styling",
      "Ready-to-publish digital exports",
    ],
    featured: false,
    subject: "OEG Creative Studio — Starter Package Enquiry (R450)",
    body: "Hi OEG Creative Studio,\n\nI would like to enquire about the Starter Package (R450 — 3 custom promotional designs).\n\nBusiness Name:\nProduct / Offer to Promote:\nPreferred Timeline:\n",
  },
  {
    name: "BUSINESS",
    price: "R950",
    subtitle: "Introductory service package · Most Popular",
    accent: "#7c3aed",
    description:
      "Built for businesses launching campaigns that combine static visuals with short-form video.",
    deliverables: [
      "5 custom promotional designs",
      "2 short promotional videos or reels",
      "Coordinated campaign look & copy hooks",
      "Multi-platform sizing (IG, TikTok, LinkedIn)",
    ],
    featured: true,
    subject: "OEG Creative Studio — Business Package Enquiry (R950)",
    body: "Hi OEG Creative Studio,\n\nI would like to enquire about the Business Package (R950 — 5 custom promotional designs + 2 short promotional videos/reels).\n\nBusiness Name:\nCampaign Overview:\nPreferred Timeline:\n",
  },
  {
    name: "MONTHLY CREATIVE PARTNER",
    price: "R1,750",
    subtitle: "Introductory monthly service package",
    accent: "#ff5500",
    description:
      "Consistent creative output for growing brands that want fresh campaigns every month.",
    deliverables: [
      "8 promotional designs per month",
      "4 short promotional videos or reels",
      "Ongoing creative direction & campaign concepts",
      "Coordinated multi-format brand assets",
    ],
    featured: false,
    subject:
      "OEG Creative Studio — Monthly Creative Partner Enquiry (R1,750)",
    body: "Hi OEG Creative Studio,\n\nI would like to enquire about the Monthly Creative Partner package (R1,750 — 8 promotional designs + 4 short promotional videos/reels).\n\nBusiness Name:\nMonthly Marketing Goals:\nPreferred Start Date:\n",
  },
];

export function CreativeStudioShowcase() {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("All");
  const [activeFormatId, setActiveFormatId] = useState<string>("poster");

  const filteredPortfolio =
    activeCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  const activeFormat =
    featuredFormats.find((f) => f.id === activeFormatId) ?? featuredFormats[0];

  return (
    <div className="studio-agency">
      {/* 1. INTRODUCTION & POSITIONING */}
      <section
        className="studio-intro section-wrap"
        aria-labelledby="studio-intro-heading"
      >
        <div className="studio-intro-grid">
          <div className="studio-intro-left">
            <span className="studio-eyebrow">
              <span className="studio-eyebrow-dot" aria-hidden="true" />
              ON-EAGLEWINGS GROUP · CREATIVE DIVISION
            </span>
            <h2 id="studio-intro-heading">
              Serious business discipline.
              <br />
              <span>Unmistakable creative energy.</span>
            </h2>
          </div>
          <div className="studio-intro-right">
            <p className="studio-lead">
              <strong>OEG Creative Studio</strong> is the advertising, branding
              and creative production division of On-Eaglewings Group. We help
              restaurants, retailers, product brands, fashion labels, technology
              companies and industrial businesses look sharper, attract
              attention and communicate with commercial clarity.
            </p>
            <div className="studio-color-strip" aria-hidden="true">
              <span style={{ background: "#7c3aed" }} />
              <span style={{ background: "#2563eb" }} />
              <span style={{ background: "#ff5500" }} />
              <span style={{ background: "#ec4899" }} />
              <span style={{ background: "#84cc16" }} />
            </div>
            <p className="studio-sub-note">
              Playful when appropriate. Commercially focused always. Built to
              give modern businesses advertising worth noticing.
            </p>
          </div>
        </div>
      </section>

      {/* 2. FEATURED MULTI-FORMAT CAMPAIGN PRESENTATION */}
      <section
        className="studio-featured"
        aria-labelledby="studio-featured-heading"
      >
        <div className="section-wrap">
          <div className="studio-header-row">
            <div>
              <span className="studio-eyebrow studio-eyebrow--dark">
                01 · COMPLETE CAMPAIGN ARCHITECTURE
              </span>
              <h2 id="studio-featured-heading">
                One brand concept.
                <br />
                <em>Every advertising format.</em>
              </h2>
            </div>
            <p className="studio-header-desc">
              We don&apos;t just hand over isolated graphics. Explore how a
              single conceptual demonstration campaign —{" "}
              <strong>VELOURA Botanicals</strong> — adapts seamlessly across
              posters, packaging, mobile stories and digital billboards.
            </p>
          </div>

          <div className="studio-campaign-stage">
            <div
              className="studio-format-tabs"
              role="tablist"
              aria-label="Campaign formats"
            >
              {featuredFormats.map((fmt) => {
                const isSelected = fmt.id === activeFormat.id;
                return (
                  <button
                    key={fmt.id}
                    role="tab"
                    aria-selected={isSelected}
                    className={`studio-format-tab${isSelected ? " is-active" : ""}`}
                    onClick={() => setActiveFormatId(fmt.id)}
                    type="button"
                  >
                    <span className="studio-format-num">{fmt.label}</span>
                    <strong>{fmt.title}</strong>
                  </button>
                );
              })}
            </div>

            <div className="studio-stage-display" role="tabpanel">
              <div className="studio-stage-visual">
                {activeFormat.frame === "smartphone" ? (
                  <div className="studio-phone-mockup">
                    <div className="studio-phone-notch" aria-hidden="true" />
                    <div className="studio-phone-screen">
                      <Image
                        src={activeFormat.image}
                        alt={activeFormat.alt}
                        fill
                        sizes="(max-width: 768px) 280px, 320px"
                        className="studio-cover-img"
                      />
                      <div className="studio-phone-overlay">
                        <span className="studio-phone-tag">SPONSORED STORY</span>
                        <div>
                          <strong>VELOURA</strong>
                          <p>Obsidian Botanicals</p>
                          <span className="studio-phone-cta">
                            Discover Collection ↑
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : activeFormat.frame === "billboard" ? (
                  <div className="studio-billboard-mockup">
                    <div className="studio-billboard-frame">
                      <Image
                        src={activeFormat.image}
                        alt={activeFormat.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 680px"
                        className="studio-cover-img"
                      />
                      <div className="studio-billboard-copy">
                        <span>NEW COLLECTION</span>
                        <strong>VELOURA</strong>
                        <p>NIGHT BOTANICALS · OUT NOW</p>
                      </div>
                    </div>
                    <div className="studio-billboard-pillar" aria-hidden="true" />
                  </div>
                ) : (
                  <div className="studio-poster-frame">
                    <Image
                      src={activeFormat.image}
                      alt={activeFormat.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 620px"
                      className="studio-cover-img"
                    />
                  </div>
                )}
              </div>
              <div className="studio-stage-info">
                <span className="studio-concept-badge">
                  CONCEPTUAL DEMONSTRATION CAMPAIGN
                </span>
                <h3>{activeFormat.title}</h3>
                <p>{activeFormat.caption}</p>
                <ul className="studio-stage-specs">
                  <li>
                    <span>Brand Concept</span>
                    <strong>VELOURA Fragrance &amp; Skincare</strong>
                  </li>
                  <li>
                    <span>Colour Direction</span>
                    <strong>Electric Purple · Obsidian · Champagne</strong>
                  </li>
                  <li>
                    <span>Deliverable Role</span>
                    <strong>{activeFormat.label}</strong>
                  </li>
                </ul>
                <a
                  className="studio-btn studio-btn--purple"
                  href="mailto:info@on-eaglewingsgroup.com?subject=OEG%20Creative%20Studio%20—%20Full%20Campaign%20Enquiry"
                >
                  Request a Campaign Like This <ArrowIcon diagonal />
                </a>
              </div>
            </div>
          </div>

          {/* Secondary Featured Pair: STRATUM Fashion & Merch */}
          <div className="studio-featured-pair">
            <article className="studio-pair-card studio-pair-card--cobalt">
              <div className="studio-pair-media">
                <Image
                  src="/images/creative-studio/stratum-fashion-editorial.jpg"
                  alt="STRATUM cobalt blue streetwear editorial campaign"
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="studio-cover-img"
                />
              </div>
              <div className="studio-pair-body">
                <span>CONCEPTUAL CAMPAIGN · FASHION EDITORIAL</span>
                <h3>STRATUM — Cobalt Signal</h3>
                <p>
                  High-contrast studio fashion photography paired with bold
                  outerwear art direction for lookbooks and launch campaigns.
                </p>
              </div>
            </article>
            <article className="studio-pair-card studio-pair-card--lime">
              <div className="studio-pair-media">
                <Image
                  src="/images/creative-studio/stratum-merch-hoodie.jpg"
                  alt="STRATUM branded hoodie and tote bag mockup"
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="studio-cover-img"
                />
              </div>
              <div className="studio-pair-body">
                <span>CONCEPTUAL CAMPAIGN · MERCHANDISE EXTENSION</span>
                <h3>STRATUM — Studio Merch Drop</h3>
                <p>
                  Seamless extension from editorial campaign into branded
                  apparel, tote bags and e-commerce product flat-lays.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. FULL CREATIVE PORTFOLIO GALLERY */}
      <section
        className="studio-portfolio section-wrap"
        id="portfolio"
        aria-labelledby="studio-portfolio-heading"
      >
        <div className="studio-header-row">
          <div>
            <span className="studio-eyebrow">02 · CREATIVE PORTFOLIO</span>
            <h2 id="studio-portfolio-heading">
              Advertising concepts across
              <br />
              <span>industries &amp; formats.</span>
            </h2>
          </div>
          <p className="studio-header-desc">
            All works shown below are original conceptual demonstration
            campaigns created by OEG Creative Studio to showcase art direction,
            product mockups and commercial design capabilities.
          </p>
        </div>

        <div
          className="studio-filter-bar"
          role="group"
          aria-label="Filter portfolio by category"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`studio-filter-pill${activeCategory === cat ? " is-active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="studio-gallery-grid">
          {filteredPortfolio.map((item) => (
            <article
              key={item.id}
              className={`studio-gallery-card studio-gallery-card--${item.aspect}`}
              style={{ "--card-accent": item.accent } as React.CSSProperties}
            >
              <div className="studio-gallery-visual">
                {item.mockupFrame === "laptop" ? (
                  <div className="studio-device-laptop">
                    <div className="studio-device-laptop-screen">
                      <Image
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 480px"
                        className="studio-cover-img"
                      />
                    </div>
                    <div className="studio-device-laptop-base" />
                  </div>
                ) : item.mockupFrame === "smartphone" ? (
                  <div className="studio-device-mini-phone">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 220px, 240px"
                      className="studio-cover-img"
                    />
                    <div className="studio-mini-phone-ui">
                      <span>9:16 STORY AD</span>
                      <strong>{item.brand}</strong>
                    </div>
                  </div>
                ) : item.mockupFrame === "billboard" ? (
                  <div className="studio-device-b2b">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="studio-cover-img"
                    />
                    <div className="studio-b2b-overlay">
                      <span>B2B INDUSTRIAL DISPLAY</span>
                      <strong>{item.brand}</strong>
                    </div>
                  </div>
                ) : (
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 520px"
                    className="studio-cover-img"
                  />
                )}
                <span className="studio-gallery-badge">
                  Conceptual Demo · {item.category}
                </span>
              </div>

              <div className="studio-gallery-body">
                <div className="studio-gallery-meta">
                  <span className="studio-gallery-brand">{item.brand}</span>
                  <span className="studio-gallery-format">{item.format}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="studio-gallery-tags">
                  {item.deliverables.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. SERVICES */}
      <section
        className="studio-services"
        id="services"
        aria-labelledby="studio-services-heading"
      >
        <div className="section-wrap">
          <div className="studio-header-row">
            <div>
              <span className="studio-eyebrow studio-eyebrow--dark">
                03 · STUDIO SERVICES
              </span>
              <h2 id="studio-services-heading">
                Everything your brand needs
                <br />
                <em>to show up boldly.</em>
              </h2>
            </div>
            <p className="studio-header-desc">
              Six core creative disciplines designed for businesses that want
              memorable visuals, sharper positioning and ready-to-run campaign
              assets.
            </p>
          </div>

          <div className="studio-services-cards">
            {services.map((srv) => (
              <article
                className="studio-srv-card"
                key={srv.number}
                style={{ "--srv-accent": srv.accent } as React.CSSProperties}
              >
                <div className="studio-srv-thumb">
                  <Image
                    src={srv.image}
                    alt={srv.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="studio-cover-img"
                  />
                  <span className="studio-srv-num">{srv.number}</span>
                </div>
                <div className="studio-srv-content">
                  <h3>{srv.title}</h3>
                  <p>{srv.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW WE WORK */}
      <section
        className="studio-process section-wrap"
        aria-labelledby="studio-process-heading"
      >
        <div className="studio-header-row">
          <div>
            <span className="studio-eyebrow">04 · HOW WE WORK</span>
            <h2 id="studio-process-heading">
              From brief to launch-ready
              <br />
              <span>creative assets.</span>
            </h2>
          </div>
          <p className="studio-header-desc">
            A clear, collaborative workflow built around commercial goals — no
            endless agency layers, just focused creative execution.
          </p>
        </div>

        <div className="studio-process-grid">
          {workflowSteps.map((item) => (
            <article className="studio-process-card" key={item.step}>
              <span className="studio-process-step">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 6. PACKAGES & PRICING */}
      <section
        className="studio-pricing"
        id="packages"
        aria-labelledby="studio-pricing-heading"
      >
        <div className="section-wrap">
          <div className="studio-header-row">
            <div>
              <span className="studio-eyebrow">
                05 · INTRODUCTORY PACKAGES &amp; PRICING
              </span>
              <h2 id="studio-pricing-heading">
                Clear creative packages.
                <br />
                <span>Built to get you moving.</span>
              </h2>
            </div>
            <p className="studio-header-desc">
              Proposed introductory service rates for design and short-form
              video production. Need something bespoke? Contact us for a
              customised scope.
            </p>
          </div>

          <div className="studio-pricing-grid">
            {packages.map((pkg) => (
              <article
                key={pkg.name}
                className={`studio-price-card${pkg.featured ? " is-featured" : ""}`}
                style={{ "--pkg-accent": pkg.accent } as React.CSSProperties}
              >
                {pkg.featured && (
                  <span className="studio-price-ribbon">MOST POPULAR</span>
                )}
                <div className="studio-price-top">
                  <span className="studio-price-sub">{pkg.subtitle}</span>
                  <h3>{pkg.name}</h3>
                  <div className="studio-price-value">{pkg.price}</div>
                  <p>{pkg.description}</p>
                </div>

                <ul className="studio-price-list">
                  {pkg.deliverables.map((d) => (
                    <li key={d}>
                      <span className="studio-check" aria-hidden="true">
                        ✓
                      </span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <a
                  className={`studio-btn ${pkg.featured ? "studio-btn--purple" : "studio-btn--dark"}`}
                  href={`mailto:info@on-eaglewingsgroup.com?subject=${encodeURIComponent(
                    pkg.subject,
                  )}&body=${encodeURIComponent(pkg.body)}`}
                >
                  Enquire About {pkg.name} <ArrowIcon diagonal />
                </a>
              </article>
            ))}
          </div>

          <div className="studio-pricing-notice">
            <p>
              <strong>Important Pricing Notice:</strong> Prices shown above are
              proposed introductory service prices for creative design and video
              production only.{" "}
              <strong>
                Paid advertising spend, media placement and platform ad budgets
                are excluded.
              </strong>{" "}
              Have specific campaign goals or custom volume requirements?{" "}
              <a href="mailto:info@on-eaglewingsgroup.com?subject=OEG%20Creative%20Studio%20—%20Custom%20Quote%20Request">
                Contact the studio for a customised quote
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* 7. CONTACT & PROJECT ENQUIRY + 8. FINAL CTA */}
      <section
        className="studio-cta-section section-wrap"
        id="enquiry"
        aria-labelledby="studio-cta-heading"
      >
        <div className="studio-cta-box">
          <div className="studio-cta-copy">
            <span className="studio-eyebrow studio-eyebrow--dark">
              06 · START A PROJECT
            </span>
            <h2 id="studio-cta-heading">
              Let&apos;s Create
              <br />
              <em>Something Unforgettable.</em>
            </h2>
            <p>
              Ready to launch a product campaign, refresh your brand visuals or
              build a consistent social media presence? Reach out directly via
              email or telephone to book a consultation or request a quote.
            </p>

            <div className="studio-cta-buttons">
              <a
                className="studio-btn studio-btn--orange"
                href="mailto:info@on-eaglewingsgroup.com?subject=OEG%20Creative%20Studio%20—%20Start%20a%20Project&body=Hi%20OEG%20Creative%20Studio%2C%0A%0AI%20would%20like%20to%20start%20a%20project%20%2F%20request%20a%20quote.%0A%0ABusiness%20Name%3A%0AService%20or%20Package%20Interest%3A%0AProject%20Summary%3A%0A"
              >
                Start Your Project <ArrowIcon diagonal />
              </a>
              <a
                className="studio-btn studio-btn--outline-light"
                href="mailto:info@on-eaglewingsgroup.com?subject=OEG%20Creative%20Studio%20—%20Book%20a%20Consultation"
              >
                Book a Consultation <ArrowIcon diagonal />
              </a>
              <Link
                className="studio-btn studio-btn--outline-light"
                href="/contact"
              >
                Group Contact Page <ArrowIcon />
              </Link>
            </div>
          </div>

          <div className="studio-cta-details">
            <div className="studio-contact-tile">
              <span>OFFICIAL EMAIL</span>
              <a href="mailto:info@on-eaglewingsgroup.com?subject=OEG%20Creative%20Studio%20Enquiry">
                info@on-eaglewingsgroup.com
              </a>
            </div>
            <div className="studio-contact-tile">
              <span>TELEPHONE</span>
              <a href="tel:+27659029010">+27 65 902 9010</a>
            </div>
            <div className="studio-contact-tile">
              <span>PARENT GROUP</span>
              <a
                href="https://www.on-eaglewingsgroup.com/"
                rel="noopener noreferrer"
                target="_blank"
              >
                on-eaglewingsgroup.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
