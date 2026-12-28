import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { siteConfig, navigation, programDetails, curriculumModules, founderQualifications, teamRoles, translations } from './siteContent';
import founderPhoto from './assets/amir-founder.png';
import './styles.css';

const Icons = {
  arrow: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" /></svg>,
  menu: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>,
  close: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>,
  check: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>,
  mail: () => <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6" /></svg>,
  instagram: () => <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>,
};

function usePage() {
  const getPage = () => location.hash.replace('#/', '') || 'home';
  const [page, setPage] = useState(getPage);
  useEffect(() => { const onHash = () => { setPage(getPage()); window.scrollTo({ top: 0, behavior: 'smooth' }); }; addEventListener('hashchange', onHash); return () => removeEventListener('hashchange', onHash); }, []);
  return page;
}

function Logo() { return <a className="logo" href="#/home" aria-label="Steppe Scholars home"><span className="logo-mark"><i></i><i></i><i></i></span><span>Steppe<br/><b>Scholars</b></span></a>; }

function LanguageToggle({ language, onChange }) {
  const options = [['en', 'English'], ['kk', 'Қазақша'], ['ru', 'Русский']];
  return <div className="language-toggle" aria-label="Choose language">{options.map(([code, label]) => <button key={code} onClick={() => onChange(code)} className={language === code ? 'active' : ''} aria-pressed={language === code}>{label}</button>)}</div>;
}

function Navbar({ language, setLanguage, page }) {
  const [open, setOpen] = useState(false);
  const t = translations[language].nav;
  useEffect(() => setOpen(false), [page]);
  return <header className="site-header"><nav className="navbar container"><Logo/><button className="menu-button" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <Icons.close/> : <Icons.menu/>}</button><div className={`nav-panel ${open ? 'open' : ''}`}><div className="nav-links">{navigation.map((link) => <a className={page === link.id ? 'current' : ''} href={`#/${link.id}`} key={link.id}>{t[link.id]}</a>)}</div><LanguageToggle language={language} onChange={setLanguage}/><a className="button button-small" href={`#/${siteConfig.signupPage}`}>{translations[language].common.join}</a></div></nav></header>;
}

function Button({ to = '#/join', children, kind = 'primary', external = false }) { return <a className={`button ${kind === 'secondary' ? 'button-secondary' : ''}`} href={to} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>{children}<Icons.arrow/></a>; }
function Eyebrow({ children }) { return <p className="eyebrow"><span></span>{children}</p>; }
function PageHero({ eyebrow, title, text, compact = false }) { return <section className={`page-hero ${compact ? 'compact' : ''}`}><div className="container"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{text}</p></div></section>; }
function SectionHeading({ eyebrow, title, text }) { return <div className="section-heading"><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{text && <p>{text}</p>}</div>; }
function ExpandableText({ text, common, summary }) { const [open, setOpen] = useState(false); const shortText = summary || text.split(/(?<=[.!?])\s/)[0]; if (shortText === text) return <p>{text}</p>; return <div className="expandable-text"><p>{open ? text : shortText}</p><button type="button" onClick={() => setOpen(!open)}>{open ? common.showLess : common.readMore}<span>{open ? '−' : '+'}</span></button></div>; }
function ExpandableList({ items, common, initiallyVisible = 5 }) { const [open, setOpen] = useState(false); const visibleItems = open ? items : items.slice(0, initiallyVisible); return <><ul className="check-list">{visibleItems.map(item => <li key={item}><span><Icons.check/></span>{item}</li>)}</ul>{items.length > initiallyVisible && <button className="text-button" type="button" onClick={() => setOpen(!open)}>{open ? common.showFewer : common.showAll}<span>{open ? '−' : '+'}</span></button>}</>; }

function Home({ t }) {
  return <><section className="hero"><div className="container hero-grid"><div className="hero-copy"><Eyebrow>{t.home.eyebrow}</Eyebrow><h1>{siteConfig.name}</h1><p className="hero-lead">{t.home.subtitle}</p><p className="hero-description">{t.home.description}</p><div className="button-row"><Button>{t.common.joinProgram}</Button><Button to="#/curriculum" kind="secondary">{t.common.exploreCurriculum}</Button></div><p className="pilot-note">{t.common.pilotNote}</p></div><div className="hero-art" aria-hidden="true"><div className="sun"></div><div className="mountain mountain-back"></div><div className="mountain mountain-front"></div><div className="path"></div><div className="hero-word">Speak<br/><em>forward</em></div></div></div></section><section className="section feature-section"><div className="container"><SectionHeading eyebrow={t.home.whatWeDoLabel} title={t.home.whatWeDo} text={t.home.whatWeDoText}/><div className="three-grid">{t.home.features.map((item, i) => <article className="feature-card" key={item.title}><h3>{item.title}</h3><p>{item.text}</p><span className="card-line"></span></article>)}</div></div></section><JoinBanner t={t}/><section className="impact-section"><div className="container impact-card"><div><Eyebrow>{t.home.impactLabel}</Eyebrow><h2>{t.home.impactTitle}</h2></div><p>{t.home.impactText}</p></div></section></>;
}

function Program({ t }) { const p = t.program; return <><PageHero eyebrow={p.eyebrow} title={p.title} text={p.intro}/><section className="section"><div className="container split-section"><div><SectionHeading eyebrow={p.overviewLabel} title={p.overviewTitle}/></div><div className="large-copy"><ExpandableText text={p.overviewText} common={t.common}/></div></div></section><section className="section warm-section"><div className="container"><SectionHeading eyebrow={p.formatLabel} title={p.formatTitle}/><div className="details-grid">{programDetails.map((detail) => <article className="detail-card" key={detail.key}><span>{detail.icon}</span><h3>{p.details[detail.key].label}</h3><p>{p.details[detail.key].value}</p></article>)}</div></div></section><section className="section"><div className="container activity-layout"><div className="activity-panel"><Eyebrow>{p.doLabel}</Eyebrow><h2>{p.doTitle}</h2><p>{p.doText}</p></div><div><ExpandableList items={p.activities} common={t.common}/></div></div></section><section className="section showcase-section"><div className="container showcase-card"><div><Eyebrow>{p.showcaseLabel}</Eyebrow><h2>{p.showcaseTitle}</h2><p>{p.showcaseText}</p></div><div className="project-card"><p>{p.showcaseQuote}</p></div></div></section><div className="container schedule-note"><span>✦</span><p>{p.scheduleNote}</p></div><JoinBanner t={t}/></>;
}

function Curriculum({ t }) { const c = t.curriculum; return <><PageHero eyebrow={c.eyebrow} title={c.title} text={c.subtitle}/><section className="section curriculum-section"><div className="container"><SectionHeading eyebrow={c.moduleLabel} title={c.moduleTitle} text={c.moduleText}/><div className="curriculum-grid">{curriculumModules.map((module, index) => <article className="curriculum-card" key={module.key}><div className="module-top"><span>{String(index + 1).padStart(2, '0')}</span><i>{module.icon}</i></div><h3>{c.modules[module.key].title}</h3><ExpandableText text={c.modules[module.key].text} common={t.common}/></article>)}</div></div></section><section className="section outcome-section"><div className="container outcome-card"><div className="outcome-icon">✦</div><div><Eyebrow>{c.outcomeLabel}</Eyebrow><h2>{c.outcomeTitle}</h2><ExpandableText text={c.outcomeText} common={t.common}/></div></div></section><JoinBanner t={t}/></>;
}

function About({ t }) { const a = t.about; return <><PageHero eyebrow={a.eyebrow} title={a.title} text={a.intro}/><section className="section about-balance-section"><div className="container about-balance-grid"><article className="about-founder-panel"><div className="founder-identity"><div className="founder-photo"><img src={founderPhoto} alt="Amir Kuanyshev"/></div><div className="founder-copy"><Eyebrow>{a.founderLabel}</Eyebrow><h2>Amir Kuanyshev</h2><p className="founder-role">{a.founderRole}</p><p className="founder-bio">{a.founderBio}</p></div></div><div className="about-qualifications"><Eyebrow>{a.backgroundLabel}</Eyebrow><h3>{a.backgroundTitle}</h3><div className="qualifications-grid">{founderQualifications.map((q, index) => <article key={q.key}><p>{a.qualifications[q.key]}</p></article>)}</div></div></article><section className="about-team-panel"><SectionHeading eyebrow={a.teamLabel} title={a.teamTitle} text={a.teamText}/><div className="team-grid">{teamRoles.map(role => <article className="team-card" key={role.key}><h3>{a.team[role.key].role}</h3><p>{a.team[role.key].responsibilities}</p></article>)}</div></section></div></section></>;
}

function ApplicationCard({ entry, url, copy, type, common }) {
  const interestLink = `mailto:${siteConfig.email}?subject=${encodeURIComponent(entry.subject)}`;
  return <article className={`application-card application-${type}`}>
    <h2>{entry.title}</h2>
    <p>{entry.text}</p>
    <h3>{copy.requirementsLabel}</h3>
    <ExpandableList items={entry.requirements} common={common}/>
    <h3>{copy.benefitsLabel}</h3>
    <ExpandableList items={entry.benefits} common={common}/>
    <div className="application-action">
      <Button to={url || interestLink} external={Boolean(url)}>{url ? copy.applyButton : copy.interestButton}</Button>
      {url && <p className="link-note">{copy.formNote}</p>}
    </div>
  </article>;
}

function Join({ t }) {
  const j = t.join;
  return <>
    <PageHero eyebrow={j.eyebrow} title={j.title} text={j.intro}/>
    <section className="section">
      <div className="container">
        {(!siteConfig.studentApplicationUrl || !siteConfig.instructorApplicationUrl) && <p className="application-status">{j.applicationNote}</p>}
        <div className="application-grid">
          <ApplicationCard entry={j.student} url={siteConfig.studentApplicationUrl} copy={j} common={t.common} type="student"/>
          <ApplicationCard entry={j.instructor} url={siteConfig.instructorApplicationUrl} copy={j} common={t.common} type="instructor"/>
        </div>
        <p className="application-schedule">{t.program.scheduleNote}</p>
      </div>
    </section>
    <section className="section contact-section"><div className="container">
      <SectionHeading eyebrow={j.contactLabel} title={j.contactTitle} text={j.contactText}/>
      <div className="contact-grid">
        <a href={`mailto:${siteConfig.email}`} className="contact-card"><span><Icons.mail/></span><div><small>{j.emailLabel}</small><strong>{siteConfig.email}</strong></div><Icons.arrow/></a>
        {siteConfig.instagramUrl && siteConfig.instagramHandle && <a href={siteConfig.instagramUrl} className="contact-card" target="_blank" rel="noreferrer"><span><Icons.instagram/></span><div><small>{j.instagramLabel}</small><strong>{siteConfig.instagramHandle}</strong></div><Icons.arrow/></a>}
      </div>
    </div></section>
  </>;
}

function JoinBanner({ t }) { return <section className="join-banner"><div className="container"><div><Eyebrow>{t.common.takeStep}</Eyebrow><h2>{t.common.ready}</h2></div><Button>{t.common.signUp}</Button></div></section>; }

function Footer({ t }) { return <footer className="footer"><div className="container footer-grid"><div><Logo/><p>{t.footer.description}</p></div><div><p className="footer-label">{t.footer.navigate}</p>{navigation.map(link => <a href={`#/${link.id}`} key={link.id}>{t.nav[link.id]}</a>)}</div><div><p className="footer-label">{t.footer.contact}</p><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>{siteConfig.instagramUrl && siteConfig.instagramHandle && <a href={siteConfig.instagramUrl}>{siteConfig.instagramHandle}</a>}</div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {siteConfig.name}</span><span>{t.footer.note}</span></div></footer>; }

function App() { const [language, setLanguage] = useState(() => Object.hasOwn(translations, localStorage.getItem('steppe-language')) ? localStorage.getItem('steppe-language') : 'en'); const page = usePage(); const t = translations[language]; useEffect(() => { localStorage.setItem('steppe-language', language); document.documentElement.lang = language; }, [language]); const pages = { home: Home, program: Program, curriculum: Curriculum, about: About, join: Join }; const CurrentPage = pages[page] || Home; return <><Navbar language={language} setLanguage={setLanguage} page={page}/><main><CurrentPage t={t}/></main><Footer t={t}/></>; }

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
