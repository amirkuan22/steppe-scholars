import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { siteConfig, navigation, translations } from './siteContent';
import founderPhoto from './assets/amir-founder.png';
import './styles.css';

const photo = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/%D0%9F%D0%BB%D0%B0%D1%82%D0%BE_%D0%90%D1%81%D1%81%D1%8B.jpg/1280px-%D0%9F%D0%BB%D0%B0%D1%82%D0%BE_%D0%90%D1%81%D1%81%D1%8B.jpg',
  source: 'https://commons.wikimedia.org/wiki/File:%D0%9F%D0%BB%D0%B0%D1%82%D0%BE_%D0%90%D1%81%D1%81%D1%8B.jpg'
};
function usePage() {
  const current = () => location.hash.replace('#/', '') || 'home';
  const [page,setPage] = useState(current);
  useEffect(() => { const update = () => { setPage(current()); window.scrollTo(0,0); }; window.addEventListener('hashchange',update); return () => window.removeEventListener('hashchange',update); },[]);
  return navigation.includes(page) ? page : 'home';
}
function Logo() {
  return <a className="logo" href="#/home" aria-label="Steppe Scholars"><span className="logo-mark" aria-hidden="true"><i/><i/><i/></span><span className="logo-type">Steppe<span>Scholars</span></span></a>;
}
function Button({children,to='#/join',variant='primary',external=false}) {
  return <a className={'button '+variant} href={to} target={external?'_blank':undefined} rel={external?'noreferrer':undefined}>{children}<span aria-hidden="true" className="arrow">↗</span></a>;
}
function TextLink({children,to,external=false}) {
  return <a className="text-link" href={to} target={external?'_blank':undefined} rel={external?'noreferrer':undefined}>{children}<span aria-hidden="true">→</span></a>;
}
function Header({page,lang,setLang,t}) {
  const [open,setOpen]=useState(false);
  useEffect(()=>setOpen(false),[page]);
  return <header className="header">
    <div className="container navbar"><Logo/>
      <button className="menu-button" type="button" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="nav-panel" aria-label={open?t.ui.close:t.ui.menu}><span/><span/></button>
      <nav id="nav-panel" className={'nav-panel '+(open?'is-open':'')} aria-label="Main navigation">
        <div className="nav-links">{navigation.map((id,i)=><a key={id} href={'#/'+id} aria-current={page===id?'page':undefined} className={page===id?'current':''} onClick={()=>setOpen(false)}>{t.nav[i]}</a>)}</div>
        <div className="languages" aria-label="Language">{[['en','EN','English'],['ru','RU','Русский'],['kk','KZ','Қазақша']].map(([code,label,name])=><button type="button" title={name} aria-label={name} aria-pressed={lang===code} className={lang===code?'active':''} key={code} onClick={()=>setLang(code)}>{label}</button>)}</div>
        <a className="button nav-apply" href="#/join" onClick={()=>setOpen(false)}>{t.ui.join}<span aria-hidden="true">↗</span></a>
      </nav>
    </div>
  </header>;
}
function SectionHeading({title,text,link,to}) {
  return <div className="section-head"><div><h2>{title}</h2>{text&&<p>{text}</p>}</div>{link&&<TextLink to={to}>{link}</TextLink>}</div>;
}
function PageHeading({title,text,eyebrow}) {
  return <section className="page-heading"><div className="container">{eyebrow&&<p className="kicker">{eyebrow}</p>}<h1>{title}</h1><p className="page-lead">{text}</p></div></section>;
}
function Facts({t}) {
  return <div className="facts">{t.facts.map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>;
}
function ApplyBand({t}) {
  return <section className="section apply-section"><div className="container"><SectionHeading title={t.home.applyTitle}/>
    <div className="path-grid">
      <article className="path-card"><h3>{t.join.student.title}</h3><p>{t.home.studentText}</p><Button to="#/join">{t.ui.student}</Button></article>
      <article className="path-card instructor-path"><h3>{t.join.instructor.title}</h3><p>{t.home.instructorText}</p><Button to="#/join" variant="light">{t.ui.instructor}</Button></article>
    </div>
  </div></section>;
}
function Home({t}) {
  return <>
    <section className="home-hero">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="kicker">{t.hero.eyebrow}</p>
          <h1>{t.hero.title}</h1>
          <p className="lead">{t.hero.lead}</p>
          <p className="hero-body">{t.hero.body}</p>
          <div className="actions"><Button>{t.ui.join}</Button><Button to="#/curriculum" variant="outline">{t.ui.explore}</Button></div>
          <p className="language-note">{t.hero.proof}</p>
        </div>
        <figure className="hero-image">
          <img src={photo.src} alt={t.ui.photo} fetchPriority="high"/>
          <figcaption><span>{t.ui.photo}</span><a href={photo.source} target="_blank" rel="noreferrer" title={t.ui.photoCredit}>{t.ui.photoCredit.replace(" · CC BY-SA 4.0","")}</a><a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a></figcaption>
        </figure>
      </div>
      <div className="container"><Facts t={t}/></div>
    </section>
    <section className="section"><div className="container">
      <SectionHeading title={t.home.title} text={t.home.intro} link={t.ui.explore} to="#/curriculum"/>
      <div className="week-preview">{t.weeks.map((w,i)=><article key={w.title} className="week-preview-card"><span className="week-number">{t.ui.week} {String(i+1).padStart(2,'0')}</span><h3>{w.title}</h3><p>{w.summary}</p></article>)}</div>
    </div></section>
    <section className="mission-section"><div className="container mission-layout"><div><p className="kicker">{t.ui.about}</p><h2>{t.home.missionTitle}</h2></div><div><p>{t.home.mission}</p><TextLink to="#/about">{t.ui.learn}</TextLink></div></div></section>
    <ApplyBand t={t}/>
  </>;
}
function Program({t}) {
  const p=t.program;
  return <>
    <PageHeading title={p.title} text={p.intro}/>
    <section className="section compact"><div className="container">
      <div className="program-overview"><p>{p.overview}</p><TextLink to="#/curriculum">{t.ui.explore}</TextLink></div>
      <div className="program-facts">{p.details.map(([label,value])=><article key={label}><span>{label}</span><strong>{value}</strong></article>)}</div>
      <div className="schedule-layout">
        <div><h2>{t.ui.schedule}</h2><div className="schedule-time">{p.time}</div><p className="muted">{p.dateNote}</p></div>
        <div className="schedule-table">{t.weeks.map((w,i)=><div key={w.title} className="schedule-row"><strong>{p.dates[i]}</strong><span>{w.title}</span><span className="session-count">2 × 90 min</span></div>)}</div>
      </div>
    </div></section>
    <section className="section soft"><div className="container"><SectionHeading title={p.rhythmTitle}/><div className="rhythm-grid">{p.rhythm.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className="section"><div className="container two-col"><article className="plain-panel"><h2>{p.showcaseTitle}</h2><p>{p.showcase}</p></article><article className="plain-panel certificate-panel"><h2>{t.ui.certificate}</h2><p>{p.certificate}</p><p className="small muted">{t.ui.notAccredited}</p></article></div></section>
  </>;
}
function Curriculum({t}) {
  const c=t.curriculum;
  return <>
    <PageHeading title={c.title} text={c.intro}/>
    <section className="section compact curriculum-section"><div className="container">
      <div className="curriculum-list">{t.weeks.map((w,i)=><section className="curriculum-week" key={w.title} id={'week-'+(i+1)}>
        <div className="week-heading"><div className="week-marker"><span>{t.ui.week}</span><strong>{String(i+1).padStart(2,'0')}</strong></div><div><h2>{w.title}</h2><p>{w.summary}</p></div><span className="week-dates">{t.program.dates[i]}</span></div>
        <div className="session-grid">{w.sessions.map(([title,text,practice],j)=><article className="session" key={title}><p className="session-label">{t.ui.session} {i*2+j+1}</p><h3>{title}</h3><p>{text}</p><div className="practice"><strong>{t.ui.practice}</strong><p>{practice}</p></div></article>)}</div>
      </section>)}</div>
      <div className="outcome"><div><h2>{c.outcomeTitle}</h2><p>{c.outcome}</p></div><Button variant="light">{t.ui.join}</Button></div>
    </div></section>
  </>;
}
function About({t}) {
  const a=t.about;
  return <>
    <PageHeading title={a.title} text={a.intro}/>
    <section className="section compact"><div className="container">
      <div className="founder-layout">
        <figure className="founder-image"><img src={founderPhoto} alt={a.founderName}/><figcaption><strong>{a.founderName}</strong><span>{a.founderRole}</span></figcaption></figure>
        <div className="founder-copy"><p className="kicker">{a.storyTitle}</p><h2>{a.founderName}</h2>{a.bio.map(p=><p key={p}>{p}</p>)}</div>
      </div>
      <div className="credentials-section">
        <SectionHeading title={a.credentialsTitle} text={a.credentialsIntro}/>
        <div className="credentials-grid">{a.credentials.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div>
    </div></section>
    <section className="section soft"><div className="container"><SectionHeading title={a.teamTitle} text={a.teamIntro}/><div className="team-grid">{a.team.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><TextLink to="#/join">{t.ui.team}</TextLink></div></section>
    <section className="section"><div className="container mission-layout"><h2>{a.missionTitle}</h2><p>{a.mission}</p></div></section>
  </>;
}
function ApplyCard({entry,url,t,kind}) {
  const destination=url||('mailto:'+siteConfig.email+'?subject='+encodeURIComponent(entry.subject));
  return <article className={'apply-card '+kind}>
    <div className="apply-card-head"><h2>{entry.title}</h2><p>{entry.subtitle}</p><Button to={destination} variant={kind==='instructor'?'light':'primary'} external={Boolean(url)}>{url?t.ui.apply:t.ui.interest}</Button></div>
    <div className="apply-card-body">
      <section><h3>{t.ui.eligibility}</h3><ul className="requirements">{entry.who.map(item=><li key={item}>{item}</li>)}</ul></section>
      <section><h3>{t.ui.benefits}</h3><div className="benefits">{entry.benefits.map(([title,text])=><div key={title}><h4>{title}</h4><p>{text}</p></div>)}</div></section>
      <section className="apply-process"><h3>{t.ui.process}</h3><ol>{entry.process.map(item=><li key={item}>{item}</li>)}</ol></section>
      <Button to={destination} external={Boolean(url)}>{url?t.ui.apply:t.ui.interest}</Button>
    </div>
  </article>;
}
function Join({t}) {
  const j=t.join;
  return <>
    <PageHeading title={j.title} text={j.intro}/>
    <section className="section compact"><div className="container">
      {(!siteConfig.studentApplicationUrl||!siteConfig.instructorApplicationUrl)&&<div className="application-status"><span className="status-dot"/><p>{t.ui.applicationNote}</p></div>}
      <div className="application-grid"><ApplyCard entry={j.student} url={siteConfig.studentApplicationUrl} t={t} kind="student"/><ApplyCard entry={j.instructor} url={siteConfig.instructorApplicationUrl} t={t} kind="instructor"/></div>
      <div className="join-details"><div><strong>{t.ui.tentative}</strong><p>{t.program.time}</p><p>{t.program.dateNote}</p></div><div><strong>{t.ui.certificate}</strong><p>{t.ui.notAccredited}</p></div></div>
    </div></section>
    <section className="section soft"><div className="container contact-layout"><div><h2>{j.contactTitle}</h2><p>{j.contactText}</p></div><Button to={'mailto:'+siteConfig.email}>{siteConfig.email}</Button></div></section>
  </>;
}
function Footer({t}) {
  return <footer className="footer"><div className="container footer-layout"><div><Logo/><p>{t.hero.eyebrow}</p></div><div className="footer-links">{navigation.map((id,i)=><a key={id} href={'#/'+id}>{t.nav[i]}</a>)}</div><div className="footer-contact"><span>{t.ui.contact}</span><a href={'mailto:'+siteConfig.email}>{siteConfig.email}</a>{siteConfig.instagramUrl&&siteConfig.instagramHandle&&<a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">{siteConfig.instagramHandle}</a>}</div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Steppe Scholars</span><span>{t.ui.status}</span></div></footer>;
}
function App() {
  const [lang,setLang]=useState(()=>{const saved=localStorage.getItem('steppe-language');return Object.hasOwn(translations,saved)?saved:'en';});
  const page=usePage(),t=translations[lang];
  useEffect(()=>{localStorage.setItem('steppe-language',lang);document.documentElement.lang=lang;document.title=(page==='home'?'Steppe Scholars':t.nav[navigation.indexOf(page)]+' | Steppe Scholars');},[lang,page,t]);
  const Current={home:Home,program:Program,curriculum:Curriculum,about:About,join:Join}[page];
  return <><Header page={page} lang={lang} setLang={setLang} t={t}/><main><Current t={t}/></main><Footer t={t}/></>;
}
createRoot(document.getElementById('root')).render(<StrictMode><App/></StrictMode>);
