import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { brand } from './data.mjs';
import './reading-assistant.css';

const topics = [
  {
    label: 'Booking',
    keywords: /\b(book(?:ing)?|appointments?|schedul\w*|prices?|pricing|costs?|fees?|rates?|availability|available)\b/i,
    answer: 'Tell us which reading you’re interested in and when you’d prefer to talk. Contact us to confirm the price, format, and availability.',
    to: '/contact',
    action: 'Request a consultation',
  },
  {
    label: 'Location',
    keywords: /\b(address|locations?|directions?|maps?|mississauga|where)\b/i,
    answer: 'Pandit Veera’s Mississauga address is listed on the Contact page. Please check appointment availability before visiting.',
    to: '/contact',
    action: 'View contact and directions',
  },
  {
    label: 'Relationships',
    keywords: /\b(love|relationships?|marriage|break\s?up|partner|ex|compatibility)\b/i,
    answer: 'A private relationship reading can help you reflect on communication, trust, or what you want to discuss after a breakup. Bring one question you want to explore.',
    to: '/services/love-and-relationship-guidance',
    action: 'Explore relationship guidance',
  },
  {
    label: 'Tarot',
    keywords: /\b(tarot|cards?|spread)\b/i,
    answer: 'Start with an open-ended question. The reader can walk through the symbolism of each card and how its position relates to your question.',
    to: '/services/tarot-card-reading',
    action: 'Explore tarot readings',
  },
  {
    label: 'Career',
    keywords: /\b(career|business|work|jobs?|promotion)\b/i,
    answer: 'Bring a decision or workplace question you want to think through. A career reading can help you organize your priorities and identify questions to look into.',
    to: '/services/business-and-career-guidance',
    action: 'Explore career guidance',
  },
  {
    label: 'Birth chart',
    keywords: /\b(birth\s*chart|kundli|jyotish|vedic|astrology|horoscope)\b/i,
    answer: 'For a birth chart reading, bring your birth date, birthplace, and approximate birth time if you know it. Mention if the time is uncertain.',
    to: '/services/birth-chart-reading',
    action: 'Explore birth chart readings',
  },
];

const fallback = {
  answer: 'I can help with readings, booking, and directions. For a question about your circumstances or a topic you don’t see here, contact Pandit Veera directly.',
  to: '/contact',
  action: 'Contact Pandit Veera',
};

export default function ReadingAssistant() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [reply, setReply] = useState(null);
  const launcher = useRef(null);
  const panel = useRef(null);
  const whatsapp = (brand.whatsapp || brand.phone).replace(/\D/g, '');

  useEffect(() => {
    if (open) panel.current?.focus();
  }, [open]);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }

  function submit(event) {
    event.preventDefault();
    const text = question.trim();
    if (!text) return;
    const topic = topics.find(item => item.keywords.test(text));
    setReply({ ...(topic || fallback), question: text });
    setQuestion('');
  }

  return (
    <div className="reading-assistant">
      <button ref={launcher} type="button" className="assistant-launcher" aria-expanded={open} aria-controls="reading-assistant-panel" onClick={() => open ? close() : setOpen(true)}>
        <span aria-hidden="true">✦</span> {open ? 'Close chat' : 'Chat'}
      </button>
      <section
        id="reading-assistant-panel"
        className="assistant-panel"
        ref={panel}
        hidden={!open}
        tabIndex={-1}
        aria-labelledby="reading-assistant-title"
        onKeyDown={event => { if (event.key === 'Escape') close(); }}
      >
        <div className="assistant-heading">
          <h2 id="reading-assistant-title">Pandit Veera assistant</h2>
          <button type="button" aria-label="Close chat" onClick={close}>×</button>
        </div>
        <p className="assistant-intro">Ask a question about a reading, booking, or the Mississauga location.</p>
        <div className="assistant-topics" role="group" aria-label="Choose a topic">
          {topics.map(topic => (
            <button key={topic.label} type="button" aria-pressed={reply?.label === topic.label} onClick={() => setReply(topic)}>{topic.label}</button>
          ))}
        </div>
        <div className="assistant-response" aria-live="polite">
          {reply && <>
            {reply.question && <p className="assistant-question">{reply.question}</p>}
            <div className="assistant-answer">
              <p>{reply.answer}</p>
              <Link to={reply.to} onClick={close}>{reply.action} <span aria-hidden="true">↗</span></Link>
            </div>
          </>}
        </div>
        <form className="assistant-form" onSubmit={submit}>
          <label htmlFor="reading-assistant-question">Your question</label>
          <div>
            <input id="reading-assistant-question" placeholder="How do I book?" value={question} onChange={event => setQuestion(event.target.value)} maxLength={250} required />
            <button type="submit">Ask</button>
          </div>
        </form>
        {whatsapp && <a className="assistant-whatsapp" href={`https://wa.me/${whatsapp}`}>Message Pandit Veera on WhatsApp <span aria-hidden="true">↗</span></a>}
      </section>
    </div>
  );
}
