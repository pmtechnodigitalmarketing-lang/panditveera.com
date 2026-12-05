import React from 'react';
import { Link } from 'react-router-dom';
import { Bloom } from './PhotoSections.jsx';
import { FAQPanel } from './EditorialSections.jsx';
import './about.css';

const approach = [
  ['Vedic astrology in plain language', 'If you’re new to Jyotish, a reading can begin with the basics of your birth chart and how its planets and houses are traditionally interpreted.'],
  ['Start with your questions', 'Bring a relationship, family, or career question. A specific situation gives us a place to start and helps keep the discussion relevant to you.'],
  ['Take time to reflect', 'You can ask how an interpretation was reached and take time afterward to consider which ideas make sense for your circumstances.'],
];

const guides = [
  ['Vedic astrology reading', '/services/vedic-astrology'],
  ['Tarot card reading', '/services/tarot-card-reading'],
  ['Love & relationship guidance', '/services/love-and-relationship-guidance'],
];

const consultationQuestions = [
  ['What should I bring to a Vedic astrology reading?', 'If you know them, share your birth date, approximate birth time, and birthplace. If the time is uncertain, mention that when you enquire so we can discuss which parts of the reading depend on it.'],
  ['How do I choose between tarot and a birth chart reading?', 'A birth chart reading focuses on planetary placements in Jyotish. A tarot reading starts with a question and explores the imagery in a card spread.'],
  ['How do I request an appointment?', 'Use the contact page to share the topic you want to discuss. Ask about available times, session format, and pricing before booking.'],
];

export default function About() {
  const base = import.meta.env.BASE_URL;

  return (
    <div className="veera-about">
      <section className="about-hero" aria-labelledby="about-title">
        <Bloom>
          <h1 id="about-title">About Pandit Veera <span>Vedic astrology &amp; spiritual guidance</span></h1>
          <p>Pandit Veera’s approach draws on Jyotish, the Indian tradition of astrology. Private readings explore birth charts, tarot symbolism, and personal questions about relationships, family, and life decisions.</p>
          <Link className="about-link" to="/services">Explore our readings <span aria-hidden="true">↗</span></Link>
        </Bloom>
        <Bloom className="about-image" delay={90}>
          <img src={base + 'photos/readings/our-approach.webp'} alt="Brass celestial instrument on a desk in warm window light" />
        </Bloom>
      </section>

      <section className="about-section about-values-section" aria-labelledby="about-values">
        <Bloom><h2 id="about-values">What guides each reading</h2></Bloom>
        <div className="about-value-grid">
          {approach.map(([title, description], index) => (
            <Bloom key={title} delay={index * 75}>
              <article><h3>{title}</h3><p>{description}</p></article>
            </Bloom>
          ))}
        </div>
      </section>

      <section className="about-section about-preparation" aria-labelledby="about-preparation">
        <Bloom className="about-image">
          <img src={base + 'photos/readings/psychic-reading.webp'} alt="Open journal, quartz stone and a cup of tea" loading="lazy" decoding="async" />
        </Bloom>
        <Bloom delay={90}>
          <h2 id="about-preparation">How to prepare for a consultation</h2>
          <ul>
            <li>For a birth chart reading, bring your birth date, approximate birth time, and birthplace if you know them.</li>
            <li>For tarot or relationship guidance, write down one or two open-ended questions you would like to discuss.</li>
            <li>Contact us from Mississauga or elsewhere in Canada to confirm the session format, availability, and pricing.</li>
          </ul>
          <Link className="about-link" to="/contact">Request a consultation <span aria-hidden="true">↗</span></Link>
        </Bloom>
      </section>

      <section className="about-guides" aria-labelledby="about-guides">
        <Bloom><h2 id="about-guides">Choose a reading</h2></Bloom>
        <div className="about-guide-grid">
          {guides.map(([name, to], index) => (
            <Bloom key={to} delay={index * 70}><Link to={to}><h3>{name} <span aria-hidden="true">↗</span></h3></Link></Bloom>
          ))}
        </div>
      </section>

      <section className="about-section about-faq" aria-labelledby="about-faq">
        <Bloom><h2 id="about-faq">Frequently asked questions</h2></Bloom>
        <FAQPanel items={consultationQuestions} />
      </section>
    </div>
  );
}
