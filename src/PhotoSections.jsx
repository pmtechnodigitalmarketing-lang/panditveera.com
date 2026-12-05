import React,{useState,useEffect,useRef} from 'react';
import {Link} from 'react-router-dom';
import {services,locations} from './data.mjs';
import './photo-sections.css';

const serviceImages=['couple,indian,wedding','tarot,cards','crystal,ball','hindu,diya','indian,wedding','astrology,manuscript','business,office','meditation,lotus','astrology,chart','incense','meditation','numbers,book','palmistry','indian,family','flowers,incense','stars,night'];
// Replace these remote sources with approved, licensed local photographs before launch.
const source=(tags,i=0)=>`https://loremflickr.com/900/650/${tags}?lock=${i+21}`;
export function Bloom({children,className='',delay=0}){const ref=useRef(null);const [live,setLive]=useState(false);useEffect(()=>{if(!('IntersectionObserver'in window)){setLive(true);return}const o=new IntersectionObserver(([e])=>setLive(e.isIntersecting),{threshold:.12});o.observe(ref.current);return()=>o.disconnect()},[]);return <div ref={ref} className={`go-bloom ${live?'go-live':''} ${className}`} style={{'--delay':`${delay}ms`}}>{children}</div>}
const available=new Set([0,1,2,3,4,5,6,7,8,9,40,50]);
const fallback={10:7,11:8,12:2,13:0,14:9,15:5,51:1,52:7};
const cityFiles=["Toronto August 2017 04.jpg","Brampton City Hall.jpg","Skyline of Mississauga, Ontario.jpg","Scarborough City Centre.JPG","Markham-suburbs aerial-edit2.jpg","Parliament Hill, Ottawa.jpg","Vancouver dusk pano.jpg","Surrey City Centre.jpg","Calgary skyline.jpg","Edmonton Downtown Skyline Panorama.jpg","Canadian Museum for Human Rights and downtown Winnipeg skyline at night, Manitoba, Canada.jpg","Montreal Twilight Panorama 2006.jpg"];
const cityUrls=["https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Toronto_August_2017_04.jpg/640px-Toronto_August_2017_04.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Brampton_City_Hall.jpg/640px-Brampton_City_Hall.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Skyline_of_Mississauga%2C_Ontario.jpg/640px-Skyline_of_Mississauga%2C_Ontario.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Scarborough_City_Centre.JPG/640px-Scarborough_City_Centre.JPG", "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Markham-suburbs_aerial-edit2.jpg/640px-Markham-suburbs_aerial-edit2.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Parliament_Hill%2C_Ottawa.jpg/640px-Parliament_Hill%2C_Ottawa.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Vancouver_dusk_pano.jpg/640px-Vancouver_dusk_pano.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Surrey_City_Centre.jpg/640px-Surrey_City_Centre.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Calgary_skyline.jpg/640px-Calgary_skyline.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Edmonton_Downtown_Skyline_Panorama.jpg/640px-Edmonton_Downtown_Skyline_Panorama.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Canadian_Museum_for_Human_Rights_and_downtown_Winnipeg_skyline_at_night%2C_Manitoba%2C_Canada.jpg/640px-Canadian_Museum_for_Human_Rights_and_downtown_Winnipeg_skyline_at_night%2C_Manitoba%2C_Canada.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Montreal_Twilight_Panorama_2006.jpg/640px-Montreal_Twilight_Panorama_2006.jpg"];
const cityPhoto=i=>cityUrls[i-70];
export function Photo({index=0,alt,serviceSlug}){const actual=available.has(index)?index:fallback[index];const [failed,setFailed]=useState(false);const [remote,setRemote]=useState(index>=70);useEffect(()=>{setFailed(false);setRemote(index>=70)},[index]);if(serviceSlug && Object.hasOwn(servicePhotoAlt, serviceSlug))return <div className="go-photo"><ReadingPhoto name={serviceSlug} alt={servicePhotoAlt[serviceSlug]}/></div>;return <div className="go-photo">{(actual!==undefined||index>=70)&&!failed?<img key={actual??index} src={index>=70?(remote?cityPhoto(index):`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(cityFiles[index-70])}?width=640`):`${import.meta.env.BASE_URL}photos/${actual??index}.webp`} alt={actual===index||index>=70?alt:'Related spiritual imagery'} loading="lazy" decoding="async" onError={()=>index>=70&&remote?setRemote(false):setFailed(true)}/>:<div className="go-city-art" aria-hidden="true"><svg viewBox="0 0 320 180"><circle cx="245" cy="40" r="25" fill="#ffd578"/><path d="M0 150V95H35V120H55V70H90V115H110V45H140V110H155V80H190V125H210V60H240V110H270V85H300V150Z" fill="#b65c27"/><path d="M0 155Q80 140 160 155T320 155V180H0Z" fill="#71351e"/></svg><small>Illustrative skyline</small></div>}</div>}
export function PhotoCards({items=services}){return <div className="go-services">{items.map((s,i)=><Bloom key={s.slug} delay={i%3*75}><Link className="go-service" to={'/services/'+s.slug}><Photo tags={serviceImages[services.indexOf(s)]||'astrology'} index={services.indexOf(s)} serviceSlug={s.slug} alt={s.name}/><div className="go-service-copy"><h3>{s.name}</h3><p>{s.desc}</p><span>Explore reading →</span></div></Link></Bloom>)}</div>}
const featuredServiceImages = {
  'love-and-relationship-guidance': 'Two ceramic coffee cups on a sunlit table',
  'tarot-card-reading': 'Illustrated tarot cards on indigo cloth',
  'psychic-reading': 'Open journal, quartz stone and a cup of tea',
  'black-magic-concerns': 'Brass diya, marigolds and incense',
  'marriage-and-compatibility': 'Two wedding bands resting on crimson fabric',
  'vedic-astrology': 'Brass astrological instrument and an open notebook',
};

const servicePhotoAlt = {
  ...featuredServiceImages,
  'family-relationship-guidance': 'Three cups of tea around a sunny dining table',
  'birth-chart-reading': 'Circular birth chart on parchment',
  numerology: 'Brass numbers three, six and nine on a wooden desk',
  'palm-reading': 'Open palm showing natural creases',
  'horoscope-reading': 'Zodiac wheel beside a small lantern',
  'business-and-career-guidance': 'Planner, pen and laptop on a work desk',
  'spiritual-healing': 'Meditation cushion and candle beside a sunlit window',
  'negative-energy-concerns': 'Open window with sunlight and a billowing curtain',
  'chakra-balancing': 'Seven colored stones arranged in a row',
  'aura-cleansing': 'Incense and a quartz crystal on a warm neutral surface',
};

function ReadingPhoto({ name, alt }) {
  return <img src={`${import.meta.env.BASE_URL}photos/readings/${name}.webp`} alt={alt} loading="lazy" decoding="async" />;
}

export function FeaturedServices() {
  const featured = services.filter(service => Object.hasOwn(featuredServiceImages, service.slug));

  return (
    <section className="featured-readings" aria-labelledby="featured-readings-title">
      <div className="featured-readings-inner">
        <Bloom className="featured-readings-heading">
          <h2 id="featured-readings-title">Astrology, Tarot &amp; <span>Spiritual Readings</span></h2>
          <p className="featured-readings-intro">
            Explore private online readings for relationship questions, marriage compatibility, birth chart interpretation,
            and spiritual concerns. Each service page explains what you can discuss and how to prepare.
          </p>
        </Bloom>
        <div className="featured-readings-grid">
          {featured.map((service, index) => (
            <Bloom key={service.slug} delay={index % 3 * 65}>
              <article className="featured-reading-card" data-service={service.slug}>
                <div className="featured-reading-image">
                  <ReadingPhoto name={service.slug} alt={featuredServiceImages[service.slug]} />
                </div>
                <div className="featured-reading-copy">
                  <h3>{service.name}</h3>
                  <p>{service.desc}</p>
                  <Link to={`/services/${service.slug}`} aria-label={`Explore ${service.name}`}>
                    Explore this reading <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            </Bloom>
          ))}
        </div>
        <Link className="featured-readings-button" to="/services">View all {services.length} services</Link>
      </div>
    </section>
  );
}

export function Philosophy() {
  return (
    <section className="reading-approach" aria-labelledby="reading-approach-title">
      <Bloom className="reading-approach-image">
        <ReadingPhoto name="our-approach" alt="Brass celestial instrument on a desk in warm window light" />
      </Bloom>
      <Bloom className="reading-approach-copy" delay={100}>
        <h2 id="reading-approach-title">What to Expect from a <span>Private Reading</span></h2>
        <p>Start with a question you want to think through. In a Vedic astrology consultation, a birth chart provides a starting point. In a tarot reading, the conversation starts with the cards and the themes you notice.</p>
        <p>Bring the details you’re comfortable sharing. You can ask how an interpretation was reached and take time to decide which ideas are relevant to your situation.</p>
        <Link className="featured-readings-button" to="/about">Read about our approach</Link>
      </Bloom>
    </section>
  );
}
const steps=[['Choose your reading','Explore a topic that matters to you.','astrology,book'],['Share your questions','Bring your thoughts to a private conversation.','writing,journal'],['Reflect and move forward','Consider your options at your own pace.','lotus,sunrise']];
export function Journey(){return <section className="section go-journey"><Bloom><span className="eyebrow">A SIMPLE BEGINNING</span><h2>Your journey in three steps</h2></Bloom><div className="go-path">{steps.map(([title,desc,tags],i)=><Bloom key={title} delay={i*100}><div className="go-petal"><Photo tags={tags} index={50+i} alt={title}/></div><span className="go-stepnum">0{i+1}</span><h3>{title}</h3><p>{desc}</p></Bloom>)}</div></section>}
export function PhotoLocations(){const [q,setQ]=useState('');const filtered=locations.filter(l=>l.name.toLowerCase().includes(q.trim().toLowerCase()));return <><input className="search" aria-label="Search cities" placeholder="Find your city" value={q} onChange={e=>setQ(e.target.value)}/><div className="go-cities">{filtered.map(l=><Bloom key={l.slug} delay={locations.indexOf(l)%3*70}><Link className="go-city" to={'/locations/'+l.slug}><Photo tags={l.name.replaceAll(' ','')+',city'} index={70+locations.indexOf(l)} alt={l.name}/><div><small>ONLINE CONSULTATIONS</small><h3>{l.name}</h3><span>Explore location →</span></div></Link></Bloom>)}</div>{!filtered.length&&<p>No matching cities.</p>}<p className="muted">Proposed online service areas; no physical office is implied.</p></>}
