import React from 'react';
import { Link } from 'react-router-dom';
import { articles } from './blog-content.mjs';
import './blog.css';

export function BlogImage({ article, eager = false }) {
  return <img src={`${import.meta.env.BASE_URL}photos/readings/${article.photo}.webp`} alt={article.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

export function Blog() {
  return (
    <div className="veera-blog">
      <header className="veera-blog-hero">
        <h1>Astrology, Tarot &amp; Relationship Blog</h1>
        <p>Practical guides from Pandit Veera on preparing for a reading, understanding your birth chart, and asking clearer relationship questions.</p>
      </header>
      <section className="veera-blog-grid" aria-label="Latest guides">
        {articles.map(article => (
          <article className="veera-blog-card" key={article.slug}>
            <Link to={`/blog/${article.slug}`}>
              <BlogImage article={article} />
              <div className="veera-blog-card-copy">
                <small>{article.category}</small>
                <h2>{article.name}</h2>
                <p>{article.desc}</p>
                <span>Read the guide <span aria-hidden="true">↗</span></span>
              </div>
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}

export function BlogArticle({ article }) {
  return (
    <article className="veera-blog">
      <header className="veera-blog-hero">
        <Link to="/blog">← Back to the blog</Link>
        <h1>{article.name}</h1>
        <p>{article.desc}</p>
      </header>
      <div className="veera-article-body">
        <BlogImage article={article} eager />
        <p className="veera-article-intro">{article.intro}</p>
        {article.sections.map(([title, content]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{content}</p>
          </section>
        ))}
        <Link className="veera-blog-service" to={article.service}>{article.serviceLabel} <span aria-hidden="true">↗</span></Link>
        <aside className="veera-blog-related" aria-label="Related guides">
          <h2>Read next</h2>
          {articles.filter(item => item.slug !== article.slug).map(item => (
            <Link key={item.slug} to={`/blog/${item.slug}`}>{item.name}</Link>
          ))}
        </aside>
      </div>
    </article>
  );
}
