import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  DoorOpen,
  MapPin,
  MessageCircle,
  MoveUpRight,
  Ruler,
} from "lucide-react";
import EnquiryForm from "@/components/enquiry-form";
import HeroSlider from "@/components/hero-slider";
import ProjectGallery from "@/components/project-gallery";
import Reveal from "@/components/reveal";
import SiteHeader from "@/components/site-header";
import {
  facilities,
  navigation,
  project,
  residences,
  sharedFeatures,
  whatsappHref,
} from "@/data/project";

const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(project.address)}`;

export default function Home() {
  return (
    <main>
      <section id="home" className="hero-shell">
        <SiteHeader />
        <HeroSlider />
      </section>

      <section id="about" className="intro-section section-pad">
        <div className="section-index">
          <span>01</span>
          <span className="section-index-line" />
          <span>The residence</span>
        </div>
        <div className="intro-grid">
          <Reveal>
            <h2 className="display-heading intro-heading">
              A more considered
              <br />
              <em>way to come home.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="intro-copy">
              <p className="eyebrow">{project.tagline}</p>
              <p>
                ESSAI Apartments brings together thoughtfully planned
                residences and everyday essentials in Mahabage. A considered
                residential address by Peacock Constructions.
              </p>
              <a className="text-link" href="#residences">
                Discover the residences <ArrowRight size={16} />
              </a>
            </div>
          </Reveal>
        </div>
        <div className="intro-rule">
          <span>Mahabage, Sri Lanka</span>
          <span>Designed for everyday living</span>
        </div>
      </section>

      <section className="facts-section section-pad" aria-labelledby="facts-title">
        <div className="facts-topline">
          <p className="eyebrow">A closer look</p>
          <p id="facts-title" className="facts-caption">
            The essentials, thoughtfully brought together.
          </p>
        </div>
        <div className="facts-grid">
          <Reveal className="fact-item">
            <span className="fact-number">01</span>
            <Ruler size={21} strokeWidth={1.4} aria-hidden="true" />
            <p className="fact-value">{project.landArea}</p>
            <p className="fact-label">{project.landAreaSqFt}</p>
          </Reveal>
          <Reveal delay={0.06} className="fact-item">
            <span className="fact-number">02</span>
            <Building2 size={21} strokeWidth={1.4} aria-hidden="true" />
            <p className="fact-value">{project.apartmentCount}</p>
            <p className="fact-label">Exclusive residences</p>
          </Reveal>
          <Reveal delay={0.12} className="fact-item">
            <span className="fact-number">03</span>
            <MoveUpRight size={21} strokeWidth={1.4} aria-hidden="true" />
            <p className="fact-value fact-value-compact">Ground + 3</p>
            <p className="fact-label">Residential floors and rooftop</p>
          </Reveal>
          <Reveal delay={0.18} className="fact-item">
            <span className="fact-number">04</span>
            <DoorOpen size={21} strokeWidth={1.4} aria-hidden="true" />
            <p className="fact-value fact-value-compact">Lift access</p>
            <p className="fact-label">Including the rooftop</p>
          </Reveal>
        </div>
      </section>

      <section className="developer-section section-pad">
        <Reveal className="developer-mark">
          <span className="developer-mark-top">A development by</span>
          <span className="developer-mark-name">PC</span>
          <span className="developer-mark-bottom">Peacock Constructions</span>
        </Reveal>
        <Reveal delay={0.1} className="developer-content">
          <div className="section-index section-index-dark">
            <span>02</span>
            <span className="section-index-line" />
            <span>About the development</span>
          </div>
          <h2 className="display-heading">
            Thoughtful homes,
            <br />
            <em>grounded in place.</em>
          </h2>
          <p>
            ESSAI Apartments is a residential development by Peacock
            Constructions, located at Welisara Watte in Mahabage. The project
            brings a collection of two- and three-bedroom residences together
            with shared facilities for daily life.
          </p>
          <a className="text-link text-link-light" href="#location">
            Find the address <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </section>

      <section id="residences" className="residences-section section-pad">
        <div className="residences-heading">
          <div className="section-index">
            <span>03</span>
            <span className="section-index-line" />
            <span>Find your fit</span>
          </div>
          <Reveal>
            <h2 className="display-heading">
              Room to live
              <br />
              <em>your way.</em>
            </h2>
          </Reveal>
          <p className="residences-intro">
            Two considered configurations, designed around the way you live.
          </p>
        </div>
        <div className="residence-list">
          {residences.map((residence) => (
            <Reveal key={residence.number} className="residence-item">
              <span className="residence-index">{residence.number}</span>
              <div className="residence-main">
                <h3>{residence.bedrooms}</h3>
                <p>{residence.size}</p>
              </div>
              <ul>
                {residence.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              <a
                className="round-link"
                href="#contact"
                aria-label={`Enquire about ${residence.bedrooms.toLowerCase()} residences`}
              >
                <ArrowUpRight size={20} strokeWidth={1.5} />
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="interior-section section-pad">
        <div className="interior-heading">
          <div className="section-index">
            <span>04</span>
            <span className="section-index-line" />
            <span>Inside ESSAI</span>
          </div>
          <Reveal>
            <h2 className="display-heading">
              Space for the
              <br />
              <em>everyday.</em>
            </h2>
          </Reveal>
        </div>
        <div className="interior-content">
          <p className="interior-lede">
            Bright, practical spaces with the details that make a home feel
            considered.
          </p>
          <ul className="feature-list">
            {sharedFeatures.map((feature, index) => (
              <li key={feature}>
                <span>0{index + 1}</span>
                {feature}
              </li>
            ))}
          </ul>
          <p className="interior-note">
            The photographs in the gallery show available room and bathroom
            views. Specific layouts and room designations are not identified in
            the supplied images.
          </p>
        </div>
      </section>

      <section id="features" className="facilities-section section-pad">
        <div className="facilities-intro">
          <div className="section-index section-index-dark">
            <span>05</span>
            <span className="section-index-line" />
            <span>Shared facilities</span>
          </div>
          <Reveal>
            <h2 className="display-heading">
              The details
              <br />
              <em>that matter.</em>
            </h2>
          </Reveal>
          <p>
            Practical shared features are part of the ESSAI Apartments
            development.
          </p>
        </div>
        <div className="facility-list">
          {facilities.map((facility) => (
            <Reveal key={facility.number} className="facility-row">
              <span>{facility.number}</span>
              <h3>{facility.title}</h3>
              <p>{facility.description}</p>
              <ArrowUpRight size={18} strokeWidth={1.4} aria-hidden="true" />
            </Reveal>
          ))}
        </div>
        <p className="facility-note">
          Rooftop gym and party space are listed in the supplied written brief;
          their completion and operating status have not been independently
          confirmed.
        </p>
      </section>

      <ProjectGallery />

      <section id="location" className="location-section section-pad">
        <div className="location-copy">
          <div className="section-index">
            <span>07</span>
            <span className="section-index-line" />
            <span>Find us</span>
          </div>
          <Reveal>
            <h2 className="display-heading">
              A place in
              <br />
              <em>Mahabage.</em>
            </h2>
          </Reveal>
          <p className="location-address">{project.address}</p>
          <p className="location-proximity">{project.proximity}</p>
          <a
            className="button button-dark"
            href={mapSearchUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open map search <MapPin size={16} />
          </a>
          <p className="location-note">
            Map link uses the supplied address; no coordinates or map asset
            were provided.
          </p>
        </div>
        <div className="location-art" aria-hidden="true">
          <span className="location-art-coordinate">ESSAI / MAHABAGE</span>
          <div className="location-art-grid" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="location-art-pin">
            <span className="location-pin-ring">
              <MapPin size={23} strokeWidth={1.25} />
            </span>
            <span className="location-pin-line" />
            <strong>ESSAI</strong>
            <small>WELISARA WATTE</small>
          </div>
          <span className="location-art-address">MAHABAGE · SRI LANKA</span>
        </div>
      </section>

      <section id="contact" className="contact-section section-pad">
        <div className="contact-heading">
          <div className="section-index">
            <span>08</span>
            <span className="section-index-line" />
            <span>Start a conversation</span>
          </div>
          <Reveal>
            <h2 className="display-heading">
              Your next step
              <br />
              <em>starts here.</em>
            </h2>
          </Reveal>
          <p>
            Speak with Peacock Constructions about ESSAI Apartments and the
            available residence details.
          </p>
          <div className="contact-direct">
            {project.phoneNumbers.map((phone) => (
              <a key={phone.international} href={`tel:${phone.international}`}>
                {phone.display} <ArrowUpRight size={14} />
              </a>
            ))}
            <a href={`mailto:${project.email}`}>
              {project.email} <ArrowUpRight size={14} />
            </a>
          </div>
          <p className="contact-disclaimer">
            {project.verification} Please confirm project details directly with
            the developer.
          </p>
        </div>
        <EnquiryForm />
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-identity">
            <a className="footer-brand" href="#home">
              ESSAI<span>.</span>
            </a>
            <p>
              {project.name} <span>by</span> {project.developer}
            </p>
            <a className="footer-top" href="#home">
              Back to top <ArrowDown size={15} />
            </a>
          </div>
          <nav className="footer-navigation" aria-label="Footer navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="footer-contact">
            <a href={mapSearchUrl} target="_blank" rel="noreferrer">
              {project.address}
            </a>
            {project.phoneNumbers.map((phone) => (
              <a key={phone.international} href={`tel:${phone.international}`}>
                {phone.display}
              </a>
            ))}
            <a href={`mailto:${project.email}`}>{project.email}</a>
            <a
              href={whatsappHref(
                "Hello, I am interested in ESSAI Apartments. Please share more details about the residences.",
              )}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp enquiry <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {project.name}</span>
          <span>{project.tagline}</span>
        </div>
      </footer>
      <a
        className="whatsapp-float"
        href={`https://wa.me/${project.whatsappNumber}?text=${encodeURIComponent("Hello, I am interested in ESSAI Apartments. Please share more details about the residences.")}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Enquire about ESSAI Apartments on WhatsApp"
      >
        <MessageCircle size={19} strokeWidth={1.7} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </main>
  );
}
