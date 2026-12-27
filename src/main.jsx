import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {links as L,skills,projects,vpc,other,journey,RESUME_URL,PHOTO_URL} from './data'
import './style.css'
const Ext=({href,children,c='btn ghost'})=><a className={c} href={href} target="_blank" rel="noreferrer">{children}</a>
const Flow=({s})=><ol className="flow" aria-label="Architecture">{s.split(' > ').map(x=><li key={x}>{x}</li>)}</ol>
const Sec=({id,title,band,children})=><section id={id} className={band?'band':''}><div className="wrap"><h2>{title}</h2>{children}</div></section>
const ICONS=['☁','⚖','📈','🐍','🔔','🧩','📦']
function Project({p:[n,d,t,f,repo],i}){return <article className={'card project'+(i?'':' featured')}>
 <div className="thumb"><span aria-hidden="true">{ICONS[i]}</span><Flow s={f}/></div>
 <div className="body"><em className={repo?'badge live':'badge'}>{repo?'Source available':'In progress'}</em><h3>{n}</h3><p>{d}</p><ul className="tags">{t.split(', ').map(x=><li key={x}>{x}</li>)}</ul>
 {repo&&<div className="row"><Ext c="btn" href={repo+'#readme'}>View project</Ext><Ext href={repo}>Source code</Ext></div>}</div></article>}
const Resume=()=>RESUME_URL?<a className="btn ghost" href={RESUME_URL} download>Download resume</a>:<button className="btn ghost" disabled>Resume coming soon</button>
function Repos(){const[r,set]=useState(null);useEffect(()=>{fetch('https://api.github.com/users/Shaikmajidali/repos?sort=updated&per_page=6').then(x=>x.ok?x.json():Promise.reject()).then(set).catch(()=>set([]))},[])
 if(!r)return <p>Loading repositories…</p>
 if(!r.length)return <p>Repositories could not be loaded. <a href={L.gh}>View them on GitHub</a>.</p>
 return <div className="grid">{r.map(x=><Ext key={x.id} c="card" href={x.html_url}><h3>{x.name}</h3><p>{x.description||x.language}</p></Ext>)}</div>}
function Contact(){const[s,set]=useState('');const[busy,setB]=useState(false)
 async function send(e){e.preventDefault();const f=e.target;setB(true);set('')
  try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))});const d=await r.json();set(d.message);if(r.ok)f.reset()}catch{set('Could not reach the server. Please email me directly.')}setB(false)}
 return <form onSubmit={send}><input name="name" placeholder="Full name" aria-label="Full name" required/><input name="email" type="email" placeholder="Email" aria-label="Email" required/><input name="subject" placeholder="Subject" aria-label="Subject" required/><textarea name="message" rows="5" placeholder="Message (10 characters or more)" aria-label="Message" minLength="10" required/><button className="btn" disabled={busy}>{busy?'Sending…':'Send message'}</button><p role="status">{s}</p></form>}
const nav=['About','Skills','Projects','Architecture','Journey','Education','Contact']
function App(){const[theme,setT]=useState('dark');const[open,setO]=useState(false)
 useEffect(()=>{document.documentElement.dataset.theme=theme},[theme])
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}));document.querySelectorAll('section .wrap').forEach(el=>{el.classList.add('reveal');o.observe(el)});return()=>o.disconnect()},[])
 const links=nav.map(n=><a key={n} href={'#'+n.toLowerCase()} onClick={()=>setO(false)}>{n}</a>)
 return <>
 <header><div className="wrap bar"><a href="#home" className="logo">Majid Ali</a><button className="menu" aria-expanded={open} onClick={()=>setO(!open)}>Menu</button><nav className={open?'open':''}>{links}</nav><button onClick={()=>setT(theme==='dark'?'light':'dark')}>{theme==='dark'?'Light':'Dark'} mode</button></div></header>
 <main>
 <div id="home" className="wrap hero"><div className="photo">{PHOTO_URL?<img src={PHOTO_URL} alt="Shaik Majid Ali"/>:<span>Profile photo</span>}{['AWS','Linux','Python','IaC'].map(t=><b key={t}>{t}</b>)}</div>
  <div><span className="eyebrow">AWS · Linux · Python · Infrastructure as Code</span><h1>Hey, I’m Shaik Majid Ali<span>Aspiring Cloud & DevOps Engineer.</span></h1><p>I am passionate about Cloud Computing, AWS Infrastructure, DevOps practices, Linux administration, and Python automation. I enjoy building practical cloud projects, exploring AWS services, and developing reliable and scalable infrastructure solutions.</p>
  <div className="row"><a className="btn" href="#projects">Explore my projects</a><a className="btn" href="#contact">Contact me</a><Resume/><Ext href={L.gh}>GitHub</Ext><Ext href={L.li}>LinkedIn</Ext><Ext href={L.full}>Full Stack portfolio</Ext></div></div></div>
 <div className="wrap stats">{[['☁','AWS','Cloud focus'],['🏆','3','College project awards'],['🎓','MCA','Currently pursuing'],['📍','Hyderabad','India']].map(([i,a,b])=><div key={b}><i aria-hidden="true">{i}</i><strong>{a}</strong><small>{b}</small></div>)}</div>
 <Sec id="about" title="About me" band><p>I am an aspiring Cloud & DevOps engineer in Hyderabad, currently pursuing an MCA. I learn by building with AWS, Linux, Python, Git and GitHub, and by exploring infrastructure automation, monitoring and deployment.</p></Sec>
 <Sec id="skills" title="Technical skills"><div className="grid">{Object.entries(skills).map(([k,v])=><div className="card" key={k}><h3>{k}</h3><ul className="tags">{v.split(', ').map(t=><li key={t}>{t}</li>)}</ul></div>)}</div></Sec>
 <Sec id="projects" title="Cloud & DevOps projects" band><div className="grid">{projects.map((p,i)=><Project key={p[0]} p={p} i={i}/>)}</div><h3>Latest GitHub repositories</h3><Repos/></Sec>
 <Sec id="architecture" title="Architecture diagrams"><p>Learning diagrams of how the services connect.</p>{[['VPC networking',vpc],...[1,2,3,4,6].map(i=>[projects[i][0],projects[i][3]])].map(([n,f])=><div key={n}><h3>{n}</h3><Flow s={f}/></div>)}</Sec>
 <Sec id="journey" title="My learning journey" band><p>A roadmap of what I am working through, not a list of mastered skills.</p><ol className="timeline">{journey.map((j,i)=><li key={j}><b>{i+1}</b>{j}</li>)}</ol></Sec>
 <Sec id="experience" title="Other development experience"><div className="grid">{other.map(([n,d,a,repo])=><article className="card" key={n}><h3>{n}</h3><p>{d}</p>{a&&<strong>{a}, college level</strong>}{repo&&<p><Ext href={repo}>Source code</Ext></p>}</article>)}</div><p><Ext c="btn" href={L.full}>Full Stack portfolio</Ext></p></Sec>
 <Sec id="education" title="Education and achievements" band><p><strong>Master of Computer Applications</strong>, currently pursuing</p><p><strong>Bachelor of Computer Applications</strong>, AIMS Degree College, 2023–2026</p><p>First prizes: College Application, E-Commerce Backend. Second prize: Taste of Hyderabad.</p><Resume/></Sec>
 <Sec id="contact" title="Let’s talk"><div className="row"><a className="btn" href={'mailto:'+L.mail}>Email me</a><Ext href={L.li}>LinkedIn</Ext><Ext href={L.gh}>GitHub</Ext></div><Contact/></Sec>
 </main>
 <footer><div className="wrap"><p className="logo">Shaik Majid Ali</p><p>Cloud & DevOps Engineer Portfolio</p><div className="row">{links}<a href={L.gh}>GitHub</a><a href={L.li}>LinkedIn</a><a href={'mailto:'+L.mail}>{L.mail}</a></div><p>© {new Date().getFullYear()} Shaik Majid Ali</p></div></footer></>}
createRoot(document.getElementById('root')).render(<App/>)
