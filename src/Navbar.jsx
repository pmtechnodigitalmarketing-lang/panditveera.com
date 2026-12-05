import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { brand, locations, services } from './data.mjs';
import './navbar.css';

const pages = [
  ['Home', '/'],
  ['About us', '/about'],
  ['Blog', '/blog'],
  ['Services', '/services', services],
  ['Contact us', '/contact'],
  ['Locations', '/locations', locations],
  ['FAQ', '/faq'],
];

export default function Navbar({ open, setOpen }) {
  const [dropdown, setDropdown] = useState('');
  const close = () => {
    setDropdown('');
    setOpen(false);
  };

  return (
    <header className="oracle-nav" onKeyDown={event => {
      if (event.key === 'Escape' && dropdown) {
        setDropdown('');
        event.currentTarget.querySelector('[aria-expanded="true"].oracle-nav-disclosure')?.focus();
      } else if (event.key === 'Escape' && open) {
        close();
        event.currentTarget.querySelector('.oracle-nav-toggle').focus();
      }
    }}>
      <Link className="oracle-nav-brand" to="/" onClick={close}>
        <img className="oracle-nav-mark" src={`${import.meta.env.BASE_URL}pandit-veera-monogram.webp`} alt="" width="44" height="44" />
        <span>Pandit Veera<small>Vedic Astrology &amp; Spiritual Guidance</small></span>
      </Link>
      {brand.instagram && <a className="oracle-nav-social" href={brand.instagram}>Instagram</a>}
      <button
        className="oracle-nav-toggle"
        type="button"
        aria-controls="oracle-primary-nav"
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
      >
        <span aria-hidden="true">{open ? '×' : '☰'}</span>
      </button>
      <nav id="oracle-primary-nav" className={open ? 'open' : ''} aria-label="Primary navigation">
        {pages.map(([label, path, items]) => items ? (
          <div className="oracle-nav-group" key={path}>
            <button
              type="button"
              className="oracle-nav-disclosure"
              aria-expanded={dropdown === path}
              aria-controls={`oracle-links${path.replace('/', '-')}`}
              onClick={() => setDropdown(dropdown === path ? '' : path)}
            >
              {label} <span aria-hidden="true">▾</span>
            </button>
            <div id={`oracle-links${path.replace('/', '-')}`} className="oracle-nav-dropdown" hidden={dropdown !== path}>
              <NavLink to={path} end onClick={close}>All {label.toLowerCase()}</NavLink>
              {items.map(item => (
                <NavLink key={item.slug} to={`${path}/${item.slug}`} onClick={close}>{item.name}</NavLink>
              ))}
            </div>
          </div>
        ) : (
          <NavLink key={path} to={path} end={path === '/'} onClick={close}>{label}</NavLink>
        ))}
        <Link className="oracle-nav-book" to="/contact" onClick={close}>Book appointment <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
  );
}
