import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { siteConfig, navigation, translations } from './siteContent';
import founderPhoto from './assets/amir-founder.png';
import './styles.css';

function usePage() {
  const current = () => location.hash.replace('#/', '').split('/')[0] || 'home';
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
      <nav id="nav-panel" className={'nav-panel '+(open?'is-open':'')} aria-label="Main navigation">
        <div className="nav-links">{navigation.map((id,i)=><a key={id} href={'#/'+id} aria-current={page===id?'page':undefined} className={page===id?'current':''} onClick={()=>setOpen(false)}>{t.nav[i]}</a>)}</div>
      </nav>
      <div className="header-controls">
        <div className="languages" aria-label="Language">{[['en','EN','English'],['kk','KZ','Қазақша'],['ru','RU','Русский']].map(([code,label,name])=><button type="button" title={name} aria-label={name} aria-pressed={lang===code} className={lang===code?'active':''} key={code} onClick={()=>{setLang(code);setOpen(false)}}>{label}</button>)}</div>
        <button className="menu-button" type="button" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="nav-panel" aria-label={open?t.ui.close:t.ui.menu}><span/><span/></button>
      </div>
    </div>
  </header>;
}

function PageHeading({title,text,tone="program"}) {
  return <div className={"page-heading tone-"+tone}><div className="container"><h1>{title}</h1>{text&&<p className="page-lead">{text}</p>}</div></div>;
}
function Home({t}) {
  return <>
    <section className="home-hero">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="kicker">{t.hero.eyebrow}</p>
          <h1>{t.hero.title}</h1>
          <p className="lead">{t.hero.lead}</p>
          <p className="language-note">{t.hero.proof}</p>
          <p className="cohort-note"><strong>{t.ui.tentative}:</strong> {t.program.period}</p>
          <div className="actions hero-actions"><Button to="#/join/student">{t.ui.applyStudent}</Button><Button to="#/join/instructor" variant="outline">{t.ui.applyInstructor}</Button></div>
          <div className="hero-details"><TextLink to="#/program">{t.ui.program}</TextLink></div>
        </div>
        <figure className="hero-visual">
          <div className="photo-frame"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/DC-SCIMUN.jpg/1280px-DC-SCIMUN.jpg" alt={t.ui.photo} fetchPriority="high"/></div>
          <figcaption><span>{t.ui.photo}</span> <a href="https://commons.wikimedia.org/wiki/File:DC-SCIMUN.jpg" target="_blank" rel="noreferrer">Scimun</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a></figcaption>
        </figure>
      </div>
      <div className="container">
        <div className="hero-facts" aria-label={t.ui.format}>
          {t.facts.slice(0,2).map(([value,label])=><div key={value}><strong>{value}</strong><span>{label}</span></div>)}
        </div>
      </div>
    </section>
    <section className="home-learning"><div className="container">
      <div className="section-heading"><h2>{t.home.title}</h2><TextLink to="#/curriculum">{t.ui.explore}</TextLink></div>
      <div className="learning-grid">{t.weeks.map((w,i)=><article key={w.title}><h3>{t.home.topics[i]}</h3><p>{w.summary}</p></article>)}</div>
    </div></section>
  </>;
}
function Program({t}) {
  const p=t.program;
  return <>
    <PageHeading title={p.title} text={p.intro}/>
    <div className="container program-content">
      <section className="schedule-layout">
        <div className="schedule-intro">
          <p className="kicker">{t.ui.tentative}</p>
          <h2>{p.period}</h2>
          <p className="schedule-time">{p.time}</p>
          <p className="muted">{p.dateNote}</p>
        </div>
        <div className="schedule-table" aria-label={t.ui.schedule}>
          {t.weeks.map((w,i)=><div className="schedule-row" key={w.title}><span className="schedule-date">{p.dates[i]}</span><span>{w.title}</span></div>)}
        </div>
      </section>
      <section className="program-rhythm">
        <div className="section-heading"><h2>{p.rhythmTitle}</h2></div>
        <p className="muted rhythm-intro">{p.overview} {p.short}</p>
        <div className="rhythm-grid">{p.rhythm.map(([title,text],i)=><article key={title}><span className="rhythm-step">{i+1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </section>
      <section className="program-bottom">
        <article><h2>{p.showcaseTitle}</h2><p>{p.showcase}</p></article>
        <article><h2>{t.ui.certificate}</h2><p>{p.certificate}</p></article>
      </section>
      <section className="program-faq">
        <h2>{p.faqTitle}</h2>
        <div className="faq-list">{p.faq.map(([question,answer])=><details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
      </section>
    </div>
  </>;
}
function Curriculum({t}) {
  return <>
    <PageHeading title={t.curriculum.title} text={t.curriculum.intro} tone="curriculum"/>
    <div className="container curriculum-content">
      {t.weeks.map((w,i)=><section className="curriculum-week" key={w.title} id={'week-'+(i+1)}>
        <div className="week-heading"><span className="week-label">{t.ui.week} {i+1}</span><h2>{w.title}</h2></div>
        <div className="session-grid">{w.sessions.map(([title,description,practice,assignment],j)=><article className="session" key={title}>
          <p className="session-label">{t.ui.session} {i*2+j+1}</p><h3>{title}</h3><p>{description}</p>
          <p className="practice"><strong>{t.ui.practice}: </strong>{practice}</p>{assignment&&<div className="assignment"><strong>{i===3&&j===1?t.ui.feedbackSurvey:t.ui.assignment}</strong><p>{assignment}</p></div>}
        </article>)}</div>
      </section>)}
    </div>
  </>;
}
function Person({name,role,photo,bio,qualifications,qualificationLabel,founder=false}) {
  return <article className={'person '+(founder?'founder':'')}>
    {photo&&<img className="person-photo" src={photo} alt={name}/>}
    <div className="person-content"><h2>{name}</h2><p className="person-role">{role}</p>
      {bio.map(p=><p className="person-bio" key={p}>{p}</p>)}
      {!!qualifications?.length&&<details className="qualifications"><summary>{qualificationLabel}<span aria-hidden="true">+</span></summary><div className="qualification-list">{qualifications.map(([title,text])=><div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div></details>}
    </div>
  </article>;
}
function About({t}) {
  const a=t.about;
  return <>
    <PageHeading title={a.title} text={a.intro} tone="about"/>
    <div className="container about-content">
      <Person founder name={a.founderName} role={a.founderRole} photo={founderPhoto} bio={a.bio} qualifications={a.credentials} qualificationLabel={a.credentialsTitle}/>
      <section className="about-mission"><h2>{a.missionTitle}</h2><p>{a.mission}</p></section>
      <section className="team-section"><h2>{a.teamTitle}</h2><p className="muted team-intro">{a.teamIntro}</p>
        <div className="team-grid">{a.team.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
    </div>
  </>;
}
function ApplyCard({entry,url,t,kind}) {
  const destination=url||('mailto:'+siteConfig.email+'?subject='+encodeURIComponent(entry.subject));
  return <article id={'apply-'+kind} className={'apply-card '+kind}>
    <div className="apply-card-head"><h2>{entry.title}</h2><p>{entry.subtitle}</p><Button to={destination} variant={kind==='instructor'?'light':'primary'} external={Boolean(url)}>{url?(kind==='student'?t.ui.applyStudent:t.ui.applyInstructor):t.ui.interest}</Button></div>
    <div className="apply-card-body">
      <section><h3>{t.ui.eligibility}</h3><ul className="requirements">{entry.who.map(item=><li key={item}>{item}</li>)}</ul></section>
      <section><h3>{t.ui.benefits}</h3><div className="benefits">{entry.benefits.map(([title,text])=><div key={title}><h4>{title}</h4><p>{text}</p></div>)}</div></section>
      <section className="apply-process"><h3>{t.ui.process}</h3><ol>{entry.process.map(item=><li key={item}>{item}</li>)}</ol></section>
      <Button to={destination} external={Boolean(url)}>{url?(kind==='student'?t.ui.applyStudent:t.ui.applyInstructor):t.ui.interest}</Button>
    </div>
  </article>;
}

function Join({t}) {
  const j=t.join;
  useEffect(()=>{const role=location.hash.split("/")[2];if(role==="student"||role==="instructor"){const frame=requestAnimationFrame(()=>document.getElementById("apply-"+role)?.scrollIntoView({block:"start"}));return ()=>cancelAnimationFrame(frame);}},[]);
  return <>
    <PageHeading title={j.title} text={j.intro} tone="join"/>
    <div className="container join-content">
      <div className="mobile-application-nav"><button type="button" onClick={()=>document.getElementById("apply-student")?.scrollIntoView({block:"start"})}>{t.ui.student} <span aria-hidden="true">↓</span></button><button type="button" onClick={()=>document.getElementById("apply-instructor")?.scrollIntoView({block:"start"})}>{t.ui.instructor} <span aria-hidden="true">↓</span></button></div>
      <div className="application-grid"><ApplyCard entry={j.student} url={siteConfig.studentApplicationUrl} t={t} kind="student"/><ApplyCard entry={j.instructor} url={siteConfig.instructorApplicationUrl} t={t} kind="instructor"/></div>
      <p className="join-note">{t.program.time}. {t.program.dateNote}</p>
      <p className="join-note">{j.contactTitle} <a href={'mailto:'+siteConfig.email}>{siteConfig.email}</a></p>
    </div>
  </>;
}
function Footer({t}) {
  return <footer className="footer"><div className="container footer-layout"><Logo/><div className="footer-contact"><a href={'mailto:'+siteConfig.email}>{siteConfig.email}</a>{siteConfig.instagramUrl&&siteConfig.instagramHandle&&<a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">{siteConfig.instagramHandle}</a>}</div><span>© {new Date().getFullYear()} Steppe Scholars</span></div></footer>;
}
function App() {
  const [lang,setLang]=useState(()=>{const saved=localStorage.getItem('steppe-language');return Object.hasOwn(translations,saved)?saved:'en';});
  const page=usePage(),t=translations[lang];
  useEffect(()=>{localStorage.setItem('steppe-language',lang);document.documentElement.lang=lang;document.title=(page==='home'?'Steppe Scholars':t.nav[navigation.indexOf(page)]+' | Steppe Scholars');},[lang,page,t]);
  const Current={home:Home,program:Program,curriculum:Curriculum,about:About,join:Join}[page];
  return <><Header page={page} lang={lang} setLang={setLang} t={t}/><main><Current t={t}/></main><Footer t={t}/></>;
}
createRoot(document.getElementById('root')).render(<StrictMode><App/></StrictMode>);
