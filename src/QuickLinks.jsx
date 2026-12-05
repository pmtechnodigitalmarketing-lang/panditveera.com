import React from 'react';
import { Link } from 'react-router-dom';
import { brand } from './data.mjs';
import './quick-links.css';

const icons = {
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></>,
  facebook: <path d="M14 21v-8h3l.5-3H14V8c0-1 .5-1.5 1.5-1.5H18V3h-2.5C12.5 3 11 4.8 11 8v2H8v3h3v8" fill="currentColor" stroke="none" />,
  location: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  whatsapp: <><path d="M20.5 11.5a8.5 8.5 0 0 1-12.8 7.3L4 20l1.2-3.7a8.5 8.5 0 1 1 15.3-4.8Z" /><path d="m9 8 1.4 2.1-1 1a7 7 0 0 0 3.5 3.5l1-1L16 15c-2 2-7-1-8-5-.2-.8.1-1.5 1-2Z" fill="currentColor" stroke="none" /></>,
  call: <path d="m7 3 3 5-2 2a15 15 0 0 0 6 6l2-2 5 3v2a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z" />,
};

function Icon({ name }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>;
}

export default function QuickLinks() {
  const phone = brand.phone.trim().replace(/[^+\d]/g, '');
  const whatsapp = (brand.whatsapp || brand.phone).replace(/\D/g, '');
  const socials = [
    ['instagram', 'Instagram', brand.instagram],
    ['facebook', 'Facebook', brand.facebook],
  ];

  return (
    <aside className="quick-links" aria-label="Social media and contact">
      {socials.map(([name, label, href]) => href && (
        <a key={name} className={`quick-link quick-link--${name}`} href={href} aria-label={label} title={label}>
          <Icon name={name} />
        </a>
      ))}
      <a className="quick-link quick-link--location" href="https://share.google/l2aWaDA72EGb975E1" aria-label="Open Pandit Veera’s Google listing" title="Open Google listing">
        <Icon name="location" />
      </a>
      {phone ? (
        <a className="quick-link quick-link--call" href={`tel:${phone}`} aria-label="Call Pandit Veera" title="Call Pandit Veera">
          <Icon name="call" />
        </a>
      ) : (
        <Link className="quick-link quick-link--call" to="/contact" aria-label="Contact Pandit Veera" title="Contact Pandit Veera">
          <Icon name="call" />
        </Link>
      )}
      {whatsapp && (
        <a className="quick-link quick-link--whatsapp" href={`https://wa.me/${whatsapp}`} aria-label="Message Pandit Veera on WhatsApp" title="WhatsApp">
          <Icon name="whatsapp" />
        </a>
      )}
    </aside>
  );
}
