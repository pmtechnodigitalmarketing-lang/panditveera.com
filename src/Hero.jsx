import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './hero.css';

const banners = [
  {
    title: 'Love Spell',
    subtitle: 'Traditional love rituals and relationship reflection',
    description: 'Explore what traditional love rituals mean to you and take time to consider what you want from a relationship. A private reading gives you room to talk through your priorities and the conversations you’d like to have.',
    topics: ['Relationship intentions', 'Compatibility and shared values', 'Communication and boundaries'],
    photo: 'love-spell',
  },
  {
    title: 'Black Magic Removal',
    subtitle: 'Private guidance on spiritual concerns',
    description: 'Talk through concerns about black magic in a calm setting. Explore the role of traditional spiritual cleansing practices and consider what brings you reassurance in your daily life.',
    topics: ['Questions about spiritual traditions', 'Symbolic cleansing practices', 'Personal routines for reflection'],
    photo: 'spiritual-cleansing',
  },
  {
    title: 'Get Ex Love Back',
    subtitle: 'Relationship guidance after a breakup',
    description: 'Take time to understand what led to the breakup and what would need to change for a healthier relationship. A private reading can help you reflect on whether reaching out feels right for both of you.',
    topics: ['Patterns from the past relationship', 'Respectful communication', 'Boundaries and next steps'],
    photo: 'reconnection',
  },
];

export default function Hero() {
  const section = useRef(null);
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const banner = banners[index];

  useEffect(() => {
    if (!window.IntersectionObserver) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .15 });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rotation = window.setTimeout(() => setIndex((index + 1) % banners.length), 12000);
    return () => window.clearTimeout(rotation);
  }, [index, visible, paused]);

  return (
    <section ref={section} className="vedic-hero" aria-label="Featured consultations">
      <div className="vedic-landscape" aria-hidden="true">
        <div key={banner.photo} className="vedic-photo" style={{ backgroundImage: `url('${import.meta.env.BASE_URL}photos/hero/${banner.photo}.webp')` }} />
        <div className="vedic-wash" />
      </div>
      <div className="vedic-center">
        <div key={banner.title} className="vedic-story">
          <p className="vedic-kicker">Private consultations</p>
          <h1>{banner.title}</h1>
          <p className="vedic-subtitle">{banner.subtitle}</p>
          <p className="vedic-description">{banner.description}</p>
          <ul className="vedic-topics">
            {banner.topics.map(topic => <li key={topic}>{topic}</li>)}
          </ul>
        </div>
        <div className="vedic-actions">
          <Link to="/contact">Book a consultation</Link>
          <Link to="/services">Explore services</Link>
        </div>
        <div className="vedic-progress" role="group" aria-label="Choose a consultation theme">
          {banners.map(({ title }, slide) => (
            <button key={title} type="button" aria-label={title} aria-pressed={index === slide} onClick={() => {
              setIndex(slide);
              setPaused(true);
            }} />
          ))}
          <button className="vedic-pause" type="button" onClick={() => setPaused(value => !value)}>
            {paused ? 'Play' : 'Pause'}
          </button>
        </div>
      </div>
    </section>
  );
}
