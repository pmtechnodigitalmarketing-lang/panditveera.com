import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { services } from './data.mjs';
import { Photo } from './PhotoSections.jsx';
import './services.css';

const groups = [
  {
    title: 'Love & relationships',
    entries: {
      'love-and-relationship-guidance': 'Choose one recent conversation or recurring disagreement you would like to understand better.',
      'marriage-and-compatibility': 'Write down two expectations you would like to discuss together, such as family involvement or plans for a shared home.',
      'family-relationship-guidance': 'Describe the family situation in a few sentences and think about which boundary or conversation would make a difference.',
    },
  },
  {
    title: 'Astrology & symbolic readings',
    entries: {
      'vedic-astrology': 'Bring your date, place, and approximate time of birth. Mention whether the time is recorded or estimated.',
      'birth-chart-reading': 'Bring your birth details and choose one part of the chart you want explained, such as the ascendant or a planetary placement.',
      'horoscope-reading': 'Choose a period you want to discuss and write down the personal decisions or questions that are on your mind.',
      numerology: 'Bring your birth date and think about which traditional number interpretation you would like explained.',
      'palm-reading': 'Ask what hand details are needed when you enquire and choose any palmistry terms you want explained.',
    },
  },
  {
    title: 'Tarot, psychic & career',
    entries: {
      'tarot-card-reading': 'Bring one or two open-ended questions and a short description of the situation you want to explore.',
      'psychic-reading': 'Choose a life change or personal question you can discuss comfortably, and decide how much background you want to share.',
      'business-and-career-guidance': 'List the career or business options you are considering and the information you still need before making a decision.',
    },
  },
  {
    title: 'Spiritual reflection',
    entries: {
      'black-magic-concerns': 'Write down what prompted your concern and any spiritual traditions or symbolic cleansing practices you would like to understand.',
      'spiritual-healing': 'Think about which reflective practices you already use and whether you want ideas that fit into your routine.',
      'negative-energy-concerns': 'Describe when and where the sense of unease comes up and which changes to your routine or surroundings you have considered.',
      'chakra-balancing': 'Choose a chakra or traditional concept you are curious about and share your preferences around reflection or breathing exercises.',
      'aura-cleansing': 'Bring a question about the symbolism of aura cleansing or describe what you want a personal ritual to represent.',
    },
  },
];

export function ServiceDirectory() {
  const [selected, setSelected] = useState('');
  const shown = selected ? groups.filter(group => group.title === selected) : groups;

  return (
    <div className="veera-services">
      <section className="veera-services-hero" aria-labelledby="services-heading">
        <h1 id="services-heading">Astrology &amp; Spiritual Reading Services</h1>
        <p>Explore Pandit Veera’s Vedic astrology, tarot, psychic, and relationship readings. Choose a topic below to see what a session covers and how to prepare.</p>
      </section>
      <section className="veera-services-shell" aria-label="Browse reading services">
        <div className="service-filters" role="group" aria-label="Filter services by topic">
          <button type="button" aria-pressed={selected === ''} onClick={() => setSelected('')}>All {services.length} services</button>
          {groups.map(({ title }) => (
            <button type="button" key={title} aria-pressed={selected === title} onClick={() => setSelected(title)}>{title}</button>
          ))}
        </div>
        <div aria-live="polite">
          {shown.map(group => (
            <section className="service-group" key={group.title}>
              <h2>{group.title}</h2>
              <div className="service-directory-grid">
                {services.filter(service => Object.hasOwn(group.entries, service.slug)).map(service => (
                  <article className="service-directory-card" key={service.slug}>
                    <div className="service-directory-image">
                      <Photo serviceSlug={service.slug} alt={service.name} />
                    </div>
                    <div className="service-directory-copy">
                      <h3>{service.name}</h3>
                      <p>{service.desc}</p>
                      <Link to={`/services/${service.slug}`} aria-label={`Explore ${service.name}`}>Explore this service <span aria-hidden="true">↗</span></Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ServiceDetail({ service }) {
  const group = groups.find(item => Object.hasOwn(item.entries, service.slug));
  const related = services.filter(item => item.slug !== service.slug && Object.hasOwn(group.entries, item.slug)).slice(0, 3);

  return (
    <article className="veera-services">
      <section className="veera-services-hero" aria-labelledby="service-heading">
        <Link className="service-back" to="/services">← All services</Link>
        <h1 id="service-heading">{service.name}</h1>
        <p>{service.desc}</p>
      </section>
      <div className="veera-services-shell">
        <div className="service-detail-grid">
          <div className="service-detail-image">
            <Photo serviceSlug={service.slug} alt={service.name} />
          </div>
          <section className="service-detail-copy">
            <h2>What the reading covers</h2>
            <p>{service.detail}</p>
            <h2>How to prepare</h2>
            <p>{group.entries[service.slug]}</p>
            <Link className="service-book" to="/contact">Request a consultation <span aria-hidden="true">↗</span></Link>
          </section>
        </div>
        <section className="service-related">
          <h2>Related readings</h2>
          <ul>
            {related.map(item => <li key={item.slug}><Link to={`/services/${item.slug}`}>{item.name}</Link></li>)}
          </ul>
        </section>
      </div>
    </article>
  );
}
