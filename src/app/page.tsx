import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  DoorOpen,
  MapPin,
  MoveUpRight,
  Ruler,
} from "lucide-react";
import Image from "next/image";
import EnquiryForm from "@/components/enquiry-form";
import HeroSlider from "@/components/hero-slider";
import ProjectGallery from "@/components/project-gallery";
import Reveal from "@/components/reveal";
import SiteHeader from "@/components/site-header";
import ScrollControls from "@/components/scroll-controls";
import FaqAssistant from "@/components/faq-assistant";
import ExperienceVideo from "@/components/experience-video";
import {
  facilities,
  logoUrl,
  navigation,
  project,
  residences,
  sharedFeatures,
  whatsappHref,
} from "@/data/project";

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <ScrollControls />
      <section id="home" className="hero-shell">
        <HeroSlider />
      </section>

      <ExperienceVideo />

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
          <Image
            className="developer-logo"
            src={logoUrl}
            alt="ESSAI Apartments by Peacock Constructions"
            width={768}
            height={859}
            sizes="(max-width: 620px) 140px, 230px"
          />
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
            Gallery images are illustrative and may be staged or enhanced.
            Specific layouts and details should be confirmed with the developer.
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
          <dl className="location-details">
            <div>
              <dt>Address</dt>
              <dd className="location-address">{project.address}</dd>
            </div>
            <div>
              <dt>Nearby road</dt>
              <dd className="location-proximity">{project.proximity}</dd>
            </div>
          </dl>
          <a
            className="button button-dark"
            href={project.mapUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="View ESSAI Apartments on Google Maps (opens in a new tab)"
          >
            View on Google Maps <MapPin size={16} aria-hidden="true" />
          </a>
          <p className="location-note">
            Find ESSAI Apartments using the Google Maps location.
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
          <span className="location-art-address">Illustration only · not a map</span>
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
            <a className="footer-brand" href="#home" aria-label="ESSAI Apartments home">
              <Image className="brand-logo" src={logoUrl} alt="" width={768} height={859} />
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
            <a
              href={project.mapUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.address} — view ESSAI Apartments on Google Maps (opens in a new tab)`}
            >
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
      <FaqAssistant />
      <a
        className="whatsapp-float"
        href={`https://wa.me/${project.whatsappNumber}?text=${encodeURIComponent("Hello, I am interested in ESSAI Apartments. Please share more details about the residences.")}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Enquire about ESSAI Apartments on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
        <span>WhatsApp</span>
      </a>
    </main>
  );
}
