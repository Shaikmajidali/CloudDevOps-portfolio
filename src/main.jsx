import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {links as L,skills,projects,vpc,other,journey,RESUME_URL,PHOTO_URL} from './data'
import './style.css'

const nav=['Home','About','Skills','Projects','Architecture','Journey','Education','Contact']

/* Simple line icons, so they look the same on every device */
const PATHS={
 cloud:'M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9Z',
 server:'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
 chart:'M4 4v16h16M8 16v-5M13 16V8M18 16v-7',
 code:'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
 bell:'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
 layers:'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
 box:'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9',
 award:'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM8.5 14L7 22l5-3 5 3-1.5-8',
 cap:'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6',
 pin:'M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12ZM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z'}
const Icon=({n})=><svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[n]}/></svg>
const PICONS=['cloud','server','chart','code','bell','layers','box']

const Ext=({href,children,c='btn ghost'})=><a className={c} href={href} target="_blank" rel="noreferrer">{children}</a>
const Flow=({s})=><ol className="flow" aria-label="Architecture">{s.split(' > ').map(x=><li key={x}>{x}</li>)}</ol>
const Sec=({id,title,intro,band,children})=><section id={id} className={band?'band':''}><div className="wrap"><h2>{title}</h2>{intro&&<p className="intro">{intro}</p>}{children}</div></section>

function Project({p:[name,desc,tech,flow,repo],i}){return <article className={'card project'+(i?'':' featured')}>
 <div className="thumb"><Icon n={PICONS[i]}/><Flow s={flow}/></div>
 <div className="body">
  <span className={repo?'badge live':'badge'}>{repo?'Source available':'In progress'}</span>
  <h3>{name}</h3><p>{desc}</p>
  <ul className="tags">{tech.split(', ').map(x=><li key={x}>{x}</li>)}</ul>
  {repo&&<div className="row"><Ext c="btn" href={repo+'#readme'}>View project</Ext><Ext href={repo}>Source code</Ext></div>}
 </div></article>}

function Repos(){const[r,set]=useState(null)
 useEffect(()=>{fetch('https://api.github.com/users/Shaikmajidali/repos?sort=updated&per_page=6').then(x=>x.ok?x.json():Promise.reject()).then(set).catch(()=>set([]))},[])
 if(!r)return <p className="intro">Loading repositories…</p>
 if(!r.length)return <p className="intro"><a href={L.gh}>See all my repositories on GitHub</a></p>
 return <div className="grid">{r.map(x=><Ext key={x.id} c="card repo" href={x.html_url}><h4>{x.name}</h4><p>{x.description||x.language||'View repository'}</p></Ext>)}</div>}

function Architecture(){
 const list=[['VPC networking',vpc],...projects.map(p=>[p[0],p[3]])]
 const[i,set]=useState(0)
 return <>
  <div className="tabs">{list.map(([n],k)=><button key={n} aria-pressed={k===i} onClick={()=>set(k)}>{n}</button>)}</div>
  <div className="diagram"><h3>{list[i][0]}</h3><Flow s={list[i][1]}/></div></>}

/* GitHub Pages has no server, so there the form opens the visitor's email app */
function Contact(){const[s,set]=useState('');const[busy,setB]=useState(false)
 const isStatic=location.hostname.endsWith('github.io')
 async function send(e){e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f))
  if(isStatic){location.href=`mailto:${L.mail}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`${d.message}\n\nFrom: ${d.name} (${d.email})`)}`
   set(`Your email app should open. If it does not, write to ${L.mail}.`);return}
  setB(true);set('')
  try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});const j=await r.json();set(j.message);if(r.ok)f.reset()}
  catch{set(`Could not reach the server. Please email ${L.mail}.`)}
  setB(false)}
 return <form onSubmit={send}>
  <input name="name" placeholder="Full name" aria-label="Full name" required/>
  <input name="email" type="email" placeholder="Email" aria-label="Email" required/>
  <input className="wide" name="subject" placeholder="Subject" aria-label="Subject" required/>
  <textarea className="wide" name="message" rows="5" placeholder="Message (10 characters or more)" aria-label="Message" minLength="10" required/>
  <button className="btn wide" disabled={busy}>{busy?'Sending…':isStatic?'Write email':'Send message'}</button>
  <p className="wide" role="status">{s}</p></form>}

function App(){
 const[theme,setT]=useState(()=>{try{return localStorage.getItem('theme')||'dark'}catch{return 'dark'}})
 const[open,setO]=useState(false)
 const[active,setA]=useState('home')
 useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('theme',theme)}catch{}},[theme])
 useEffect(()=>{
  const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');reveal.unobserve(e.target)}}))
  document.querySelectorAll('section .wrap').forEach(el=>{el.classList.add('reveal');reveal.observe(el)})
  const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setA(e.target.id)}),{rootMargin:'-45% 0px -50% 0px'})
  nav.forEach(n=>{const el=document.getElementById(n.toLowerCase());el&&spy.observe(el)})
  return()=>{reveal.disconnect();spy.disconnect()}},[])
 const links=nav.map(n=><a key={n} href={'#'+n.toLowerCase()} className={active===n.toLowerCase()?'on':''} onClick={()=>setO(false)}>{n}</a>)
 return <>
 <header><div className="wrap bar">
  <a href="#home" className="logo"><em>SMA</em> Cloud</a>
  <nav className={open?'open':''}>{links}</nav>
  <div className="tools">
   <button onClick={()=>setT(theme==='dark'?'light':'dark')}>{theme==='dark'?'Light':'Dark'} mode</button>
   <button className="menu" aria-expanded={open} onClick={()=>setO(!open)}>Menu</button>
  </div></div></header>
 <aside className="follow" aria-label="Profiles"><span>Follow me</span><Ext c="" href={L.gh}>GH</Ext><Ext c="" href={L.li}>in</Ext><a href={'mailto:'+L.mail}>@</a></aside>
 <main>
 <div id="home" className="wrap hero">
  <div className="photo"><img src={PHOTO_URL} alt="Shaik Majid Ali"/>{['AWS','Linux','Python','IaC'].map(t=><b key={t}>{t}</b>)}</div>
  <div>
   <h1>Hey, I’m Shaik Majid Ali<span>Cloud & <i>DevOps</i> Engineer.</span></h1>
   <p>Aspiring engineer, passionate about AWS infrastructure, DevOps practices, Linux administration and Python automation. I build practical cloud projects and develop reliable, scalable infrastructure solutions.</p>
   <div className="row"><a className="btn" href="#contact">Let’s talk</a><a className="btn ghost" href="#projects">View my projects</a>{RESUME_URL&&<a className="btn ghost" href={RESUME_URL} download>Download resume</a>}</div>
  </div></div>

 <div className="wrap"><div className="stats">{[['cloud','AWS','Cloud focus'],['box',projects.length,'Cloud projects'],['award','3','College project awards'],['cap','MCA','Currently pursuing'],['pin','Hyderabad','India']].map(([i,a,b])=><div key={b}><Icon n={i}/><strong>{a}</strong><small>{b}</small></div>)}</div></div>

 <section id="about"><div className="wrap split">
  <div><h2 className="left">What do I do?</h2><p>I am an aspiring Cloud & DevOps engineer in Hyderabad, currently pursuing an MCA. I learn by building with AWS, Linux, Python, Git and GitHub, and by exploring infrastructure automation, monitoring and deployment.</p><a className="btn" href="#skills">All skills</a></div>
  <ul className="services">{[['cloud','AWS Infrastructure'],['layers','Infrastructure as Code'],['code','Python Automation']].map(([i,t])=><li key={t}><Icon n={i}/>{t}</li>)}</ul></div></section>

 <Sec id="skills" title="Technical skills" band><div className="grid">{Object.entries(skills).map(([k,v])=><div className="card" key={k}><h3>{k}</h3><ul className="tags">{v.split(', ').map(t=><li key={t}>{t}</li>)}</ul></div>)}</div></Sec>
 <Sec id="projects" title="Cloud & DevOps projects" intro="AWS projects covering storage, scaling, monitoring, automation and containers."><div className="grid">{projects.map((p,i)=><Project key={p[0]} p={p} i={i}/>)}</div><h3 className="sub">Latest GitHub repositories</h3><Repos/></Sec>
 <Sec id="architecture" title="Architecture diagrams" intro="Learning diagrams of how the services connect. Pick one." band><Architecture/></Sec>
 <Sec id="journey" title="My learning journey" intro="A roadmap of what I am working through, not a list of mastered skills."><ol className="timeline">{journey.map((j,i)=><li key={j}><b>{i+1}</b>{j}</li>)}</ol></Sec>
 <Sec id="education" title="Education and achievements" band>
  <div className="edu">{[['Master of Computer Applications','Currently pursuing'],['Bachelor of Computer Applications','AIMS Degree College, 2023–2026']].map(([a,b])=><div className="card" key={a}><Icon n="cap"/><h3>{a}</h3><p>{b}</p></div>)}</div>
  <h3 className="sub">Other development work</h3>
  <div className="grid">{other.map(([n,d,a,repo])=><article className="card" key={n}><h3>{n}</h3><p>{d}</p>{a&&<span className="badge">{a}, college level</span>}{repo&&<p><a href={repo} target="_blank" rel="noreferrer">Source code →</a></p>}</article>)}</div>
  <p className="intro"><Ext c="btn" href={L.full}>Full Stack portfolio</Ext></p></Sec>

 <Sec id="contact" title="Got a project? Let’s talk!" intro="Have a role, internship or project in mind? Send me a message."><div className="panel"><Contact/><div className="row center"><a href={'mailto:'+L.mail}>{L.mail}</a><a href={L.li}>LinkedIn</a><a href={L.gh}>GitHub</a></div></div></Sec>
 </main>
 <footer><div className="wrap"><p className="logo"><em>SMA</em> Cloud</p><div className="row">{links}</div><p>© {new Date().getFullYear()} Shaik Majid Ali · Cloud & DevOps Engineer Portfolio</p></div></footer></>}
createRoot(document.getElementById('root')).render(<App/>)