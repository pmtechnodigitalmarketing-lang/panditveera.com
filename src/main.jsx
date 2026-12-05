import {Testimonials,BlogCards,FAQPanel} from './EditorialSections.jsx';
import {Bloom,Photo,PhotoCards,PhotoLocations,FeaturedServices,Philosophy,Journey} from './PhotoSections.jsx';
import Hero from './Hero.jsx';
import About from './About.jsx';
import { ContactPage, LocationDirectory, LocationDetail, FaqPage } from './VisitorPages.jsx';
import { ServiceDirectory, ServiceDetail } from './Services.jsx';
import { Blog, BlogArticle } from './Blog.jsx';
import Navbar from './Navbar.jsx';
import QuickLinks from './QuickLinks.jsx';
import ReadingAssistant from './ReadingAssistant.jsx';
import React,{useEffect,useState} from 'react';import{createRoot,hydrateRoot}from'react-dom/client';import{BrowserRouter,Link,useLocation}from'react-router-dom';import{brand,services,locations,articles,metadata}from'./data.mjs';import './style.css';
const symbols={sun:'☉',moon:'☾',star:'✦',heart:'♡',cards:'♢',eye:'◉'};
const photos=['photo-1600428853876-fb5a850b444f','photo-1518709268805-4e9042af9f23','photo-1500530855697-b586d89ba3ee','photo-1519681393784-d120267933ba'];
function Art({icon='sun'}){return <div className="art"><div className="orbit"/><div className="orbit inner"/><span>{symbols[icon]||'✦'}</span><i>✧</i><b>✧</b></div>}
function Reveal({children,side='up',className=''}){return <div className={'reveal '+side+' '+className}>{children}</div>}
function CTA() {
  return (
    <section className="oracle-consultation" aria-labelledby="booking-heading">
      <Bloom className="oracle-booking-heading">
        <h2 id="booking-heading">Book a <span>private reading</span></h2>
      </Bloom>
      <Bloom className="oracle-booking-copy" delay={100}>
        <p>Tell us what you’d like to discuss and request a time for your online consultation.</p>
        <Link className="oracle-booking-link" to="/contact">Request a consultation <span aria-hidden="true">↗</span></Link>
      </Bloom>
    </section>
  );
}

function SiteFooter() {
  const phoneLabel = brand.phone.replace(/^\+1(\d{3})(\d{3})(\d{4})$/, '+1 ($1) $2-$3');

  return (
    <footer className="oracle-site-footer">
      <Bloom className="oracle-footer-intro">
        <Link to="/">Pandit Veera</Link>
        <p>Vedic astrology, tarot and spiritual guidance.</p>
        <address className="oracle-footer-contact">
          {brand.phone && <a href={`tel:${brand.phone}`}>{phoneLabel}</a>}
          {brand.email && <a href={`mailto:${brand.email}`}>{brand.email}</a>}
          {brand.mapsUrl ? <a href={brand.mapsUrl}>{brand.address}</a> : brand.address}
        </address>
      </Bloom>
      <Bloom delay={60}>
        <h3>Explore</h3>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/locations">Locations</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/testimonials">Testimonials</Link>
      </Bloom>
      <Bloom delay={120}>
        <h3>Consultations</h3>
        <Link to="/contact">Book a reading</Link>
        <Link to="/faq">Frequently asked questions</Link>
        <Link to="/contact">Contact</Link>
      </Bloom>
      <Bloom delay={180}>
        <h3>Site information</h3>
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
        <a href={import.meta.env.BASE_URL + 'photos/credits.json'}>Photo credits</a>
      </Bloom>
      <small>© {new Date().getFullYear()} Pandit Veera</small>
    </footer>
  );
}
function Cards(props){return <PhotoCards {...props}/>}
function Heading({tag='THE GOLDEN ORACLE',title,children}){return <section className="pagehead"><span className="eyebrow">{tag}</span><h1>{title}</h1><p>{children}</p></section>}
function Home(){return <><Hero/><FeaturedServices/><Philosophy/><Journey/><section className="section"><h2>Connect from your city</h2><PhotoLocations/></section><Testimonials/><section className="section oracle-home-blog"><Bloom><h2>Astrology &amp; Tarot <span>Blog</span></h2></Bloom><BlogCards/></section><section className="section oracle-home-faq"><Bloom><h2>Frequently Asked <span>Questions</span></h2></Bloom><FAQPanel/></section><CTA/></>}
function Content({path}){if(path==='/contact')return <ContactPage/>;if(path==='/locations')return <><LocationDirectory/><CTA/></>;if(path==='/faq')return <><FaqPage/><CTA/></>;if(path==='/about')return <><About/><CTA/></>;if(path==='/')return <Home/>;if(path==='/blog')return <><Blog/><CTA/></>;if(path==='/services')return <><ServiceDirectory/><CTA/></>;const s=services.find(x=>path==='/services/'+x.slug),l=locations.find(x=>path==='/locations/'+x.slug),a=articles.find(x=>path==='/blog/'+x.slug);if(s)return <><ServiceDetail service={s}/><CTA/></>;if(l)return <><LocationDetail location={l}/><CTA/></>;if(a)return <><BlogArticle article={a}/><CTA/></>;const titles={testimonials:'Client perspectives',privacy:'Privacy policy',terms:'Terms & disclaimer'};const key=path.slice(1);return <><Heading title={titles[key]||'Page not found'}/><section className="section">{key==='testimonials'?<Testimonials/>:key==='privacy'?<p>This demo does not submit or store enquiry data. If a business email is configured, the form opens your email application. Before launch, the operator must publish a privacy policy covering actual data handling, retention and contact details.</p>:key==='terms'?<p>Spiritual readings are for reflection and entertainment. No outcomes are guaranteed. Services do not replace medical, legal, financial or mental health advice. Final pricing, cancellation and refund terms must be supplied by the operator before launch.</p>:<Link to="/">Return home</Link>}</section><CTA/></>}
export function App(){const {pathname}=useLocation();const [menu,setMenu]=useState(false);useEffect(()=>{setMenu(false);window.scrollTo(0,0);const m=metadata(pathname);document.title=m.title;document.querySelector('meta[name=description]')?.setAttribute('content',m.description);if(!('IntersectionObserver' in window))return;const observer=new IntersectionObserver(entries=>entries.forEach(e=>{e.target.classList.toggle('visible',e.isIntersecting)}),{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));return()=>observer.disconnect()},[pathname]);return <><div className="top">✦ PRIVATE ONLINE CONSULTATIONS · A MOMENT FOR YOURSELF ✦</div><Navbar open={menu} setOpen={setMenu}/><main><Content path={pathname}/></main><SiteFooter/><QuickLinks/><ReadingAssistant/></>}
if(typeof document!=='undefined'){const root=document.getElementById('root');const app=<BrowserRouter><App/></BrowserRouter>;root.hasChildNodes()?hydrateRoot(root,app):createRoot(root).render(app)}

