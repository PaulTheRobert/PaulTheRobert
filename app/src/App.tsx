import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { caseStudies, experiences, fieldNotes, workshop, siteLinks } from './content';
import type { Category } from './content';
import { BaseballLab } from './Lab';
import { MatchingLab } from './MatchingLab';

const nav = [
  { to: '/', label: 'Home' },
  { to: '/career', label: 'Career' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/lab', label: 'MLB Lab' },
  { to: '/workshop', label: 'Workshop' },
  { to: '/field-notes', label: 'Field Notes' },
  { to: '/about', label: 'About' },
];

function Arrow({ children }: { children: ReactNode }) {
  return <span className="link-label">{children}<span aria-hidden="true">↗</span></span>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return <header className="site-header">
    <div className="nav-wrap">
      <Link to="/" className="brand" aria-label="Paul Robert Davis, home">
        <span className="brand-initials">PD<span>.</span></span>
        <span className="brand-name">Paul Robert Davis</span>
      </Link>
      <button className="menu-toggle" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(v => !v)}>{open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '×' : '≡'}</span></button>
      <nav id="site-navigation" className={'nav-links' + (open ? ' nav-open' : '')} aria-label="Main navigation">
        {nav.map(({ to, label }) => <NavLink key={to} end={to === '/'} to={to}>{label}</NavLink>)}
      </nav>
      <a className="header-external" href={siteLinks.github} target="_blank" rel="noreferrer">GitHub ↗</a>
    </div>
  </header>;
}

function Footer() {
  return <footer className="footer">
    <div className="container footer-inner">
      <div><strong>Paul Robert Davis</strong><p>Data, systems, and the real world.</p></div>
      <div className="footer-links"><a href={siteLinks.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={siteLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={siteLinks.legacy}>Original website ↗</a></div>
    </div>
  </footer>;
}

function SectionHead({ title, link, linkLabel }: { title: string; link?: string; linkLabel?: string }) {
  return <div className="section-head"><h2>{title}</h2>{link && <Link className="text-link" to={link}><Arrow>{linkLabel ?? 'View all'}</Arrow></Link>}</div>;
}

function PageIntro({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return <div className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="intro-text">{intro}</p></div>;
}

function StudyCard({ study }: { study: typeof caseStudies[number] }) {
  return <Link className="study-card" to={'/portfolio/' + study.slug}>
    <span className="card-category">{study.category}</span>
    <div className="study-result">{study.result}</div>
    <h3>{study.title}</h3>
    <p>{study.summary}</p>
    <span className="card-action"><Arrow>Read case study</Arrow></span>
  </Link>;
}

function Home() {
  return <>
    <section className="hero">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">Data engineering • business intelligence • beyond</p>
          <h1>Understanding<br />complex systems.<br /><em>Building better ones.</em></h1>
          <p className="hero-description">I'm Paul, a business intelligence leader and hands-on problem solver. I enjoy translating complex data into useful decisions—and figuring out how things work in the real world.</p>
          <div className="hero-actions"><Link className="button primary" to="/portfolio">Explore my work <span aria-hidden="true">↗</span></Link><Link className="button secondary" to="/career">Career & experience</Link></div>
        </div>
        <figure className="hero-image">
          <img src={import.meta.env.BASE_URL + 'bay-morning.webp'} alt="An atmospheric view across a Northern California bay, with a small sailboat in the distance" />
          <figcaption>Bay-inspired editorial image</figcaption>
        </figure>
      </div>
    </section>
    <div className="container">
      <section className="feature-section">
        <SectionHead title="Selected work" link="/portfolio" linkLabel="All case studies" />
        <div className="study-grid">{caseStudies.slice(0, 3).map(study => <StudyCard key={study.slug} study={study} />)}</div>
      </section>
      <section className="feature-section">
        <div className="lab-feature">
          <div><p className="eyebrow">The MLB Lab</p><h2>Baseball, one pitch at a time.</h2><p>A place to explore baseball as a data problem: game events, pitch-level analysis, and the engineering that makes those questions possible.</p><Link className="button light" to="/lab">Open the Lab <span aria-hidden="true">↗</span></Link></div>
          <div className="lab-mini" aria-hidden="true">
            <div className="mini-top"><span>Pitch locations</span><span>DEMO</span></div>
            <div className="mini-zone">
              <i style={{left:'24%',top:'17%'}}></i><i style={{left:'42%',top:'31%'}}></i><i style={{left:'65%',top:'45%'}}></i><i style={{left:'37%',top:'58%'}}></i><i style={{left:'78%',top:'66%'}}></i><i style={{left:'58%',top:'75%'}}></i><i style={{left:'47%',top:'49%'}}></i>
            </div>
            <div className="mini-bottom"><span>Fastball</span><span>Breaking ball</span><span>Offspeed</span></div>
          </div>
        </div>
      </section>
      <section className="feature-section beyond">
        <SectionHead title="Beyond the desk" />
        <div className="beyond-grid">
          <Link to="/workshop" className="beyond-card"><span className="card-category">The workshop</span><h3>Making things work again.</h3><p>Classic vehicles, a wooden boat, and the engineering lessons learned along the way.</p><span className="card-action"><Arrow>Visit the workshop</Arrow></span></Link>
          <Link to="/field-notes" className="beyond-card"><span className="card-category">Field notes</span><h3>Always something to learn.</h3><p>Sailing, travel, the outdoors, and the value of curiosity beyond work.</p><span className="card-action"><Arrow>Read field notes</Arrow></span></Link>
        </div>
      </section>
    </div>
  </>;
}

function Career() {
  return <div className="container page">
    <PageIntro eyebrow="Career" title="Building systems people can use." intro="My work spans operational systems, data integration, analytics and BI leadership. I’m interested in the intersection of technical design, business process and the people using both." />
    <div className="career-layout">
      <section className="timeline" aria-label="Career history">
        {experiences.map((job, i) => <article className="timeline-item" key={job.organization}>
          <div className={'timeline-marker' + (i === 0 ? ' current' : '')}></div>
          <p className="timeline-date">{job.period}{job.location && <span className="timeline-location"> · {job.location}</span>}</p>
          <h2>{job.organization}</h2><h3>{job.role}</h3><p>{job.description}</p>
          <div className="tags">{job.tools.map(tag => <span key={tag}>{tag}</span>)}</div>
          <details className="career-details">
            <summary>Selected accomplishments</summary>
            <ul>{job.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
            {job.relatedStudies && <div className="career-studies">{caseStudies.filter(study => job.relatedStudies?.includes(study.slug)).map(study => <Link className="text-link" key={study.slug} to={`/portfolio/${study.slug}`}>{study.title} →</Link>)}</div>}
          </details>
        </article>)}
      </section>
      <aside className="career-aside">
        <article className="side-panel"><h2>Areas of focus</h2><ul><li>Enterprise business intelligence</li><li>Microsoft Fabric & Power BI</li><li>SQL & dimensional modeling</li><li>Data integration & architecture</li><li>Business systems & team leadership</li></ul></article>
        <article className="side-panel"><h2>Education</h2><p><strong>B.S. Business Administration</strong></p><p>Project Management<br />California State University, Chico<br />May 2015</p><p>Outstanding Achievement in Management</p><hr /><p><strong>Certified Associate in Project Management (CAPM)</strong></p><p>Project Management Institute · Earned December 2016</p></article>
      </aside>
    </div>
  </div>;
}

function Portfolio() {
  const filters = ['All', 'Analytics', 'Data engineering', 'Business systems'] as const;
  const [category, setCategory] = useState<'All' | Category>('All');
  const filtered = useMemo(() => category === 'All' ? caseStudies : caseStudies.filter(x => x.category === category), [category]);
  return <div className="container page">
    <PageIntro eyebrow="Portfolio" title="Work, not just a list of tools." intro="A collection of practical problems, design decisions and results from my work in data, analytics and business systems." />
    <div className="filters" role="group" aria-label="Filter case studies">{filters.map(value => <button className={value === category ? 'filter active' : 'filter'} aria-pressed={value === category} onClick={() => setCategory(value)} key={value}>{value}</button>)}</div>
    <div className="study-grid portfolio-grid">{filtered.map(study => <StudyCard key={study.slug} study={study} />)}</div>
    <aside className="note-block"><strong>Work in progress</strong><p>Future additions will include architecture diagrams and carefully anonymized or synthetic demonstrations of modern BI platform patterns.</p></aside>
  </div>;
}

function CaseDetail() {
  const { slug } = useParams();
  const study = caseStudies.find(item => item.slug === slug);
  if (!study) return <NotFound />;
  return <div className="container page">
    <Link className="back-link" to="/portfolio">← All case studies</Link>
    <PageIntro eyebrow={study.category} title={study.title} intro={study.summary} />
    <div className="detail-layout">
      <article className="prose">{study.slug === 'fuzzy-matching' && <section className="match-case-cta"><h2>Try the interactive lab</h2><p>Adjust matching thresholds and weights, compare fictional customer records, and inspect the edit-distance algorithm.</p><Link className="button primary" to="/portfolio/fuzzy-matching/demo">Open customer matching lab <span aria-hidden="true">↗</span></Link></section>}<section><h2>Business challenge</h2><p>{study.challenge}</p></section><section><h2>Approach</h2><ol>{study.approach.map(x => <li key={x}>{x}</li>)}</ol></section><section><h2>Result</h2><ul>{study.outcomes.map(x => <li key={x}>{x}</li>)}</ul></section></article>
      <aside className="side-panel"><p className="eyebrow">Outcome</p><div className="detail-metric">{study.result}</div><hr /><p>{study.context}</p><div className="tags">{study.tools.map(x => <span key={x}>{x}</span>)}</div></aside>
    </div>
  </div>;
}

function Workshop() {
  return <div className="container page"><PageIntro eyebrow="Workshop" title="Making things work again." intro="Mechanical projects, restoration, and the practical satisfaction of solving problems with your hands." /><div className="journal-grid">{workshop.map(item => <Link className="journal-card" to={'/workshop/' + item.slug} key={item.slug}><div className="journal-icon" aria-hidden="true">{item.kind.includes('boat') ? '≈' : '⌁'}</div><span className="card-category">{item.kind}</span><h2>{item.title}</h2><p>{item.description}</p><span className="card-action"><Arrow>Project overview</Arrow></span></Link>)}</div></div>;
}

function FieldNotes() {
  return <div className="container page"><PageIntro eyebrow="Field notes" title="Curiosity beyond work." intro="A place for observations, new skills, outings and the occasional lesson learned far from a computer." /><div className="journal-grid">{fieldNotes.map(item => <Link className="journal-card" to={'/field-notes/' + item.slug} key={item.slug}><span className="card-category">{item.category}</span><h2>{item.title}</h2><p>{item.description}</p><span className="card-action"><Arrow>Explore topic</Arrow></span></Link>)}</div></div>;
}

function JournalDetail({ kind }: { kind: 'workshop' | 'field-notes' }) {
  const { slug } = useParams();
  const item = (kind === 'workshop' ? workshop : fieldNotes).find(x => x.slug === slug);
  if (!item) return <NotFound />;
  return <div className="container page"><Link className="back-link" to={'/' + kind}>← {kind === 'workshop' ? 'All workshop projects' : 'All field notes'}</Link><PageIntro eyebrow={kind === 'workshop' ? 'Workshop' : 'Field notes'} title={item.title} intro={item.description} /><article className="prose"><h2>Project overview</h2><p>{item.detail}</p><div className="note-block"><strong>More to come</strong><p>Photographs, individual entries and project milestones will be added here as I build out the journal.</p></div></article></div>;
}

function About() {
  return <div className="container page"><PageIntro eyebrow="About" title="A little about me." intro="My name is Paul Robert Davis. I work in business intelligence and data engineering, and I'm endlessly interested in how people, processes and technical systems work together." />
    <div className="about-layout">
      <article className="prose"><section><h2>What I do</h2><p>I lead BI work, develop data solutions and help turn business questions into useful information. My background includes manufacturing, ERP, integrations, reporting and enterprise analytics.</p></section><section><h2>What I enjoy</h2><p>I enjoy exploring baseball data, building useful tools, working on old vehicles and boats, and spending time outdoors. I want this site to be a place to connect those interests and document what I learn.</p></section></article>
      <aside className="side-panel"><h2>Find me online</h2><a className="contact-link" href={siteLinks.github} target="_blank" rel="noreferrer">GitHub <span>↗</span></a><a className="contact-link" href={siteLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a></aside>
    </div>
  </div>;
}

function NotFound() { return <div className="container page"><PageIntro eyebrow="404" title="That page isn't here." intro="The site may have moved since you last visited." /><Link className="button primary" to="/">Back to home</Link></div>; }

function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    const section = nav.find(x => x.to === pathname || (x.to !== '/' && pathname.startsWith(x.to + '/')));
    document.title = (section?.label === 'Home' ? 'Data, Systems & Projects' : section?.label ?? 'Page not found') + ' | Paul Robert Davis';
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return <><a href="#main-content" className="skip-link" onClick={e => { e.preventDefault(); const main = document.getElementById('main-content'); main?.focus(); main?.scrollIntoView(); }}>Skip to content</a><Header /><RouteEffects /><main id="main-content" tabIndex={-1}><Routes>
    <Route path="/" element={<Home />} /><Route path="/career" element={<Career />} /><Route path="/portfolio" element={<Portfolio />} /><Route path="/portfolio/:slug" element={<CaseDetail />} /><Route path="/portfolio/fuzzy-matching/demo" element={<MatchingLab />} />
    <Route path="/lab" element={<BaseballLab />} /><Route path="/workshop" element={<Workshop />} /><Route path="/workshop/:slug" element={<JournalDetail kind="workshop" />} />
    <Route path="/field-notes" element={<FieldNotes />} /><Route path="/field-notes/:slug" element={<JournalDetail kind="field-notes" />} /><Route path="/about" element={<About />} /><Route path="*" element={<NotFound />} />
  </Routes></main><Footer /></>;
}
