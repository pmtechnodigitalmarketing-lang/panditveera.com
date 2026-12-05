import React,{useState} from 'react';
import {Link} from 'react-router-dom';
import {articles,faqs} from './data.mjs';
import {Bloom} from './PhotoSections.jsx';
import { BlogImage } from './Blog.jsx';
import './editorial.css';
const sampleFeedback = [
  { source: 'Relationship guidance', text: 'I appreciated having space to think through my relationship questions.' },
  { source: 'Career guidance', text: 'The discussion helped me organize my career questions.' },
  { source: 'Birth chart reading', text: 'I enjoyed learning about the symbolism of a birth chart.' },
  { source: 'Private consultation', text: 'The conversation was calm and easy to follow.' },
  { source: 'Personal priorities', text: 'I liked the opportunity to reflect on my priorities.' },
  { source: 'Personal reflection', text: 'The reading encouraged me to consider different perspectives.' },
];

export function Testimonials({ reviews = [] }) {
  const sample = reviews.length === 0;
  const entries = sample ? sampleFeedback : reviews;
  const [index, setIndex] = useState(0);
  const position = index % entries.length;
  const visible = Array.from({ length: Math.min(3, entries.length) }, (_, offset) => entries[(position + offset) % entries.length]);
  const title = sample ? 'Sample reading feedback' : 'Client testimonials';

  function move(step) {
    setIndex(current => (current % entries.length + step + entries.length) % entries.length);
  }

  return (
    <section className="section go-reviews" aria-label={title}>
      <Bloom className="go-review-intro">
        <h2>{title}</h2>
        <p>{sample ? 'These fictional examples illustrate topics a private reading can cover.' : 'Perspectives shared by our clients.'}</p>
      </Bloom>
      <div className="feedback-layout">
        <div className="feedback-display" key={position} aria-live="polite">
          {visible.map((feedback, offset) => {
            const rating = Number(feedback.rating);
            return (
              <figure className="feedback-card" key={offset}>
                <span className="feedback-quote-mark" aria-hidden="true">“</span>
                <blockquote>{feedback.text}</blockquote>
                <figcaption>
                  <strong>{sample ? feedback.source : feedback.name}</strong>
                  <span>{sample ? 'Illustrative example' : feedback.source || 'Client feedback'}</span>
                  {!sample && rating > 0 && rating <= 5 && <span className="feedback-rating">{rating} / 5</span>}
                </figcaption>
              </figure>
            );
          })}
        </div>
        {entries.length > 1 && (
          <div className="feedback-controls" role="group" aria-label="Browse feedback">
            <button type="button" onClick={() => move(-1)} aria-label="Previous feedback"><span aria-hidden="true">←</span></button>
            <span aria-live="polite">{position + 1} / {entries.length}</span>
            <button type="button" onClick={() => move(1)} aria-label="Next feedback"><span aria-hidden="true">→</span></button>
          </div>
        )}
      </div>
    </section>
  );
}

export function BlogCards(){return <div className="go-blog-grid">{articles.map((a,i)=><Bloom key={a.slug} delay={i*90}><Link className="go-blog-card" to={'/blog/'+a.slug}><div className="go-photo"><BlogImage article={a}/></div><div><small>{a.category}</small><h3>{a.name}</h3><p>{a.desc}</p><strong>Read article →</strong></div></Link></Bloom>)}</div>}
export function FAQPanel({items=faqs}={}){return <div className="go-faq-panel">{items.map(([q,a],i)=><Bloom key={q} delay={i * 65}><details><summary><span>{q}</span><span className="go-plus" aria-hidden="true">+</span></summary><p>{a}</p></details></Bloom>)}</div>}
