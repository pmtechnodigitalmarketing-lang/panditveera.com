import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { brand, locations, services } from './data.mjs';
import { FAQPanel } from './EditorialSections.jsx';
import { Photo } from './PhotoSections.jsx';
import './visitor-pages.css';

const consultationFaqs = [
  ['How do I request a consultation?', 'Use the contact page to tell us which reading you are interested in and when you would prefer to talk. Ask for confirmation of the time, session format, and price before booking.'],
  ['Can I request an online reading from another Canadian city?', 'Yes. Include your city and time zone in your enquiry so we can discuss times that work for you.'],
  ['Where is Pandit Veera located?', 'The Mississauga address is 7086 Airport Rd, Mississauga, ON L4T 2G8, Canada. Contact us before travelling to confirm whether an in-person appointment is available.'],
  ['What should I bring to a Vedic astrology reading?', 'If available, bring your birth date, birth time, and birthplace. Let us know if your birth time is approximate or unknown.'],
  ['How do I prepare for a tarot reading?', 'Write down one or two open-ended questions. A short note about the situation can help you explain which part you want to explore.'],
  ['How much does a reading cost?', 'Contact us with the reading you are considering. Confirm pricing and what is included before reserving a time.'],
  ['Can a reading guarantee an outcome?', 'Readings are for personal reflection. They cannot guarantee a future event, another person’s decision, or the outcome of a relationship.'],
  ['Can I discuss concerns about black magic?', 'You can discuss your concerns and ask about the symbolism of traditional cleansing practices. A consultation cannot verify supernatural harm or promise removal.'],
];

function PageIntro({ title, description, back }) {
  return (
    <section className="visitor-hero">
      {back && <Link to="/locations">← All locations</Link>}
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}

function ContactForm() {
  const [status, setStatus] = useState('');

  function openDraft(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const body = Array.from(fields, ([label, value]) => `${label}: ${value}`).join('\n');
    const subject = encodeURIComponent('Pandit Veera consultation enquiry');
    setStatus('Send the draft from your email app. You can also copy the email address shown on this page.');
    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="visitor-form visitor-card" onSubmit={openDraft}>
      <h2>Request a consultation</h2>
      <p>This form opens a draft in your email app.</p>
      <div className="visitor-fields">
        <label>Name<input name="Name" autoComplete="name" required /></label>
        <label>Email<input name="Email" type="email" autoComplete="email" required /></label>
      </div>
      <div className="visitor-fields">
        <label>Reading
          <select name="Reading" defaultValue="">
            <option value="">Help me choose</option>
            {services.map(service => <option key={service.slug}>{service.name}</option>)}
          </select>
        </label>
        <label>City or time zone<input name="City or time zone" autoComplete="address-level2" /></label>
      </div>
      <label>What would you like to discuss?<textarea name="Message" rows="5" required /></label>
      <button type="submit" className="visitor-button">Open email draft <span aria-hidden="true">↗</span></button>
      <div role="status">{status}</div>
    </form>
  );
}

export function ContactPage() {
  const whatsapp = (brand.whatsapp || brand.phone).replace(/\D/g, '');
  const phoneLabel = brand.phone.replace(/^\+1(\d{3})(\d{3})(\d{4})$/, '+1 ($1) $2-$3');

  return (
    <div className="visitor-page">
      <PageIntro title="Contact Pandit Veera" description="Ask about Vedic astrology, tarot, or relationship readings in Mississauga and online across Canada." />
      <div className="visitor-shell visitor-contact">
        <section className="visitor-card visitor-contact-details" aria-label="Contact details">
          <h2>Get in touch</h2>
          <address>
            <div><strong>Phone</strong><a href={`tel:${brand.phone}`}>{phoneLabel}</a></div>
            <div><strong>Email</strong><a href={`mailto:${brand.email}`}>{brand.email}</a></div>
            <div><strong>Mississauga address</strong><a href={brand.mapsUrl}>{brand.address}</a></div>
          </address>
          <p>Contact us before visiting to confirm appointment availability.</p>
          <div className="visitor-actions">
            <a className="visitor-button" href={brand.mapsUrl}>Get directions</a>
            {whatsapp && <a className="visitor-button visitor-outline" href={`https://wa.me/${whatsapp}`}>Message on WhatsApp</a>}
          </div>
        </section>
        <ContactForm />
      </div>
    </div>
  );
}

export function LocationDirectory() {
  const [query, setQuery] = useState('');
  const cities = [...locations].sort((a, b) => a.name.localeCompare(b.name));
  const visible = cities.filter(city => city.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="visitor-page">
      <PageIntro title="Mississauga & Canadian Online Reading Areas" description="Find the Mississauga address or choose your city for information about requesting an online reading with Pandit Veera." />
      <div className="visitor-shell">
        <section className="visitor-card visitor-location-feature">
          <div><h2>Mississauga, Ontario</h2><p>{brand.address}</p></div>
          <a className="visitor-button" href={brand.mapsUrl}>Open Google Maps <span aria-hidden="true">↗</span></a>
        </section>
        <section aria-labelledby="online-areas">
          <h2 id="online-areas">Online consultations by city</h2>
          <label className="visitor-search">Find your city
            <input type="search" placeholder="Search Canadian cities" value={query} onChange={event => setQuery(event.target.value)} />
          </label>
          <div className="visitor-city-grid" aria-live="polite">
            {visible.map(city => (
              <Link className="visitor-card visitor-city" key={city.slug} to={`/locations/${city.slug}`}>
                <div className="visitor-city-image">
                  <Photo index={70 + locations.indexOf(city)} alt={`City view of ${city.name}`} />
                </div>
                <div className="visitor-city-copy">
                  <strong>{city.name}</strong>
                  <span>Reading options <span aria-hidden="true">↗</span></span>
                </div>
              </Link>
            ))}
            {visible.length === 0 && <p>No matching cities. <Link to="/contact">Ask about online availability</Link>.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}

export function LocationDetail({ location }) {
  const local = location.slug === 'mississauga';
  const relatedServices = [
    ['Vedic astrology', '/services/vedic-astrology'],
    ['Tarot card reading', '/services/tarot-card-reading'],
    ['Love & relationship guidance', '/services/love-and-relationship-guidance'],
  ];

  return (
    <div className="visitor-page">
      <PageIntro
        back
        title={local ? 'Astrology & Tarot in Mississauga' : `Online Astrology & Tarot for ${location.name}`}
        description={local ? 'Explore Vedic astrology, tarot, and relationship readings with Pandit Veera in Mississauga.' : `Explore private Vedic astrology, tarot, and relationship consultations online from ${location.name}.`}
      />
      <div className="visitor-shell visitor-contact">
        <section className="visitor-card">
          <h2>{local ? 'Mississauga address' : `Request a reading from ${location.name}`}</h2>
          {local ? <><p>{brand.address}</p><p>Contact us before visiting to confirm appointment availability.</p><a className="visitor-button" href={brand.mapsUrl}>Get directions</a></> :
            <><p>When you enquire, share the reading you are interested in, your time zone, and a few times that suit you. Confirm the session format and pricing before booking.</p><Link className="visitor-button" to="/contact">Ask about an online reading</Link></>}
        </section>
        <section className="visitor-card visitor-location-services">
          <h2>Choose a reading</h2>
          {relatedServices.map(([label, path]) => <Link key={path} to={path}>{label} <span aria-hidden="true">↗</span></Link>)}
          <Link to="/services">View all services</Link>
        </section>
      </div>
    </div>
  );
}

export function FaqPage() {
  return (
    <div className="visitor-page">
      <PageIntro title="Frequently Asked Questions" description="Find out how to book an astrology or tarot consultation, what to bring, and how online readings work." />
      <section className="visitor-shell visitor-faq" aria-label="Consultation questions">
        <FAQPanel items={consultationFaqs} />
        <Link className="visitor-button" to="/contact">Ask another question <span aria-hidden="true">↗</span></Link>
      </section>
    </div>
  );
}
