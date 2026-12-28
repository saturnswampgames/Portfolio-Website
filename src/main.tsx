import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {projects, categories, type Category, type Project} from './projects';
import './styles.css';

type IconName = 'home'|'folder'|'person'|'game'|'mail'|'sun'|'moon'|'arrow'|'left'|'right'|'x'|'search'|'grid'|'box'|'layers'|'cursor'|'spark'|'check'|'wifi';
function Icon({name,size=22}:{name:IconName;size?:number}){
 const paths:Record<IconName,React.ReactNode>={
 home:<><path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/></>,
 folder:<path d="M3 6h7l2 3h9v11H3z"/>,
 person:<><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>,
 game:<><path d="M7 8h10a5 5 0 0 1 4.7 4l1 4a3 3 0 0 1-5 3L15 16H9l-2.7 3a3 3 0 0 1-5-3l1-4A5 5 0 0 1 7 8Z"/><path d="M6 12v4M4 14h4M16 12h.01M19 14h.01"/></>,
 mail:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/></>,
 sun:<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></>,
 moon:<path d="M20 15a9 9 0 0 1-11-11A9 9 0 1 0 20 15Z"/>,
 arrow:<path d="M5 12h14m-6-6 6 6-6 6"/>,
 left:<path d="m15 6-6 6 6 6"/>,right:<path d="m9 6 6 6-6 6"/>,
 x:<path d="m6 6 12 12M18 6 6 18"/>,
 search:<><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></>,
 grid:<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
 box:<><path d="m3 7 9-4 9 4v10l-9 4-9-4V7Z"/><path d="m3 7 9 4 9-4m-9 4v10"/></>,
 layers:<><path d="m3 9 9-6 9 6-9 6zM3 13l9 6 9-6M3 17l9 6 9-6"/></>,
 cursor:<path d="m4 3 16 11-8 2-3 6z"/>,
 spark:<><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/></>,
 check:<path d="m5 12 4 4 10-10"/>,wifi:<><path d="M3 9a14 14 0 0 1 18 0M6 13a9 9 0 0 1 12 0m-9 4a4 4 0 0 1 6 0"/><circle cx="12" cy="20" r=".5"/></>
 };
 return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}
const folderMeta:Record<Exclude<Category,'All'>,{color:string;light:string;code:string;icon:IconName}> = {
 Branding:{color:'#496bde',light:'#bcd0ff',code:'BRAND',icon:'layers'},
 Packaging:{color:'#bf7539',light:'#ffd59d',code:'PACK',icon:'box'},
 'Web & UI/UX':{color:'#218771',light:'#acf2d9',code:'WEB',icon:'cursor'},
 Campaigns:{color:'#945f9e',light:'#efd1ef',code:'MOTION',icon:'spark'}
};
const phrases=['brand identities','packaging that thinks','digital experiences','creative campaigns'];
const navigation=[{name:'Home',id:'home',icon:'home'},{name:'Work',id:'work',icon:'folder'},{name:'About',id:'about',icon:'person'},{name:'Playground',id:'play',icon:'game'},{name:'Contact',id:'contact',icon:'mail'}] as const;
function scrollToId(id:string){document.getElementById(id)?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})}
function App(){
 const [dark,setDark]=useState(()=>localStorage.getItem('saurabhos-theme')==='night');
 const [clock,setClock]=useState(new Date());
 const [phrase,setPhrase]=useState(0);
 const [category,setCategory]=useState<Category>('All');
 const [selected,setSelected]=useState(0);
 const [modal,setModal]=useState<'archive'|'project'|null>(null);
 const [project,setProject]=useState<Project>(projects[0]);
 const [query,setQuery]=useState('');
 const [active,setActive]=useState('home');
 const [fun,setFun]=useState(false);
 const [found,setFound]=useState<number[]>([]);
 const [answer,setAnswer]=useState(0);
 const dialog=useRef<HTMLDialogElement>(null);
 const prevFocus=useRef<HTMLElement|null>(null);
 useEffect(()=>{const a=setInterval(()=>setClock(new Date()),30000);const b=setInterval(()=>setPhrase(x=>(x+1)%phrases.length),2800);return()=>{clearInterval(a);clearInterval(b)}},[]);
 useEffect(()=>{document.documentElement.dataset.theme=dark?'night':'day';localStorage.setItem('saurabhos-theme',dark?'night':'day')},[dark]);
 useEffect(()=>{const ob=new IntersectionObserver(entries=>{const v=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(v)setActive(v.target.id)},{rootMargin:'-15% 0px -45% 0px',threshold:0}); navigation.forEach(n=>{const el=document.getElementById(n.id);if(el)ob.observe(el)});return()=>ob.disconnect()},[]);
 useEffect(()=>{if(modal){if(!dialog.current?.open){prevFocus.current=document.activeElement as HTMLElement;dialog.current?.showModal();}document.body.style.overflow='hidden'}else{dialog.current?.close();document.body.style.overflow='';prevFocus.current?.focus()}return()=>{document.body.style.overflow=''}},[modal]);
 const openArchive=(cat:Category='All')=>{setCategory(cat);setQuery('');setModal('archive')};
 const openProject=(p:Project)=>{setProject(p);setModal('project')};
 const list=projects.filter(p=>(category==='All'||p.category.includes(category))&&(p.name+' '+p.description+' '+p.category.join(' ')).toLowerCase().includes(query.toLowerCase()));
 const featured=[projects[0],projects[1],projects[3]];
 const f=featured[selected];
 const navigate=(id:string)=>{setActive(id);if(id==='work')scrollToId('work');else scrollToId(id)};
 const questions=[['What do you actually do?','I bring together branding, packaging, visual storytelling and digital design. I enjoy the space where design meets the way people use a product.'],['How do you approach a brief?','I start with the problem, not the software. Then I explore the audience, the material or medium, and what the design needs to communicate.'],['What’s your background?','I come from printing and packaging technology, with experience in creative strategy and digital projects. That mix lets me think beyond the surface of a design.']];
 return <div className="os">
  <a className="skip" href="#work">Skip to work</a>
  <header className="menubar">
   <button className="brandmark" onClick={()=>navigate('home')} aria-label="SaurabhOS home"><span className="mark">S<span>.</span></span><span>Saurabh<span className="mono faint">.OS</span></span></button>
   <div className="workspace-path mono">WORKSPACE <span>/</span> SAURABH SETIA</div>
   <div className="sys"><span className="signal"><Icon name="wifi" size={17}/></span><button className="theme" aria-label={dark?'Switch to day mode':'Switch to night mode'} onClick={()=>setDark(!dark)}><Icon name={dark?'sun':'moon'} size={18}/></button><time>{clock.toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})} IST</time></div>
  </header>
  <main className="shell">
   <div className="tabs">{navigation.map(n=><button key={n.id} onClick={()=>navigate(n.id)} className={active===n.id?'active':''}><Icon name={n.icon} size={17}/>{n.name}</button>)}<span className="build mono">PORTFOLIO / V.01</span></div>
   <section className="hero paper" id="home">
    <div className="hero-status"><span className="live"><i/> OPEN TO OPPORTUNITIES</span><span className="mono loc">INDIA · WORKING EVERYWHERE</span></div>
    <aside className="profile-stamp"><div className="stamp-bar mono">PLAYER CARD<span>01</span></div><img src="./media/portrait.webp" alt="Saurabh Setia portrait"/><div className="stamp-bottom"><b>Saurabh Setia</b><span className="mono">DESIGNER / MAKER</span></div></aside>
    <div className="hero-copy">
     <div className="eyebrow mono"><span className="crosshair">+</span> YOUR FRIENDLY NEIGHBOURHOOD CREATIVE</div>
     <p className="hello">Hey, I’m</p><h1>Saurabh<span>.</span></h1>
     <p className="sub">A multidisciplinary designer with a thing for good ideas,<br className="desk-break"/> thoughtful packaging and digital experiences.</p>
     <div className="terminal"><Icon name="search" size={19}/><span>I make <strong key={phrase}>{phrases[phrase]}</strong><span className="caret">▍</span></span></div>
     <div className="cta"><button className="primary" onClick={()=>navigate('work')}>Explore my work <Icon name="folder" size={19}/></button><button className="text-btn" onClick={()=>navigate('contact')}>Let's connect</button></div>
    </div>
    <aside className="sidequest"><button className="controller" aria-label="Open the playground" onClick={()=>navigate('play')}><svg viewBox="0 0 144 105" aria-hidden="true"><defs><linearGradient id="pad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fafdf5"/><stop offset="1" stopColor="#a5b1aa"/></linearGradient></defs><path d="M42 24h60c19 0 23 14 29 38l5 18c3 19-13 25-24 13L91 71H53L32 93c-11 12-27 6-24-13l5-18c6-24 10-38 29-38Z" fill="#172822" stroke="#152820" strokeWidth="3"/><path d="M42 17h60c18 0 24 17 30 39l4 16c4 19-12 25-23 13L91 64H53L31 85C20 97 4 91 8 72l4-16c6-22 12-39 30-39Z" fill="url(#pad)" stroke="#eff5ee" strokeWidth="2"/><path d="M31 32h13v9h9v13h-9v9H31v-9h-9V41h9z" fill="#233b34"/><circle cx="110" cy="42" r="6" fill="#ffb24e"/><circle cx="99" cy="53" r="6" fill="#c9f36c"/><circle cx="121" cy="53" r="6" fill="#5074e6"/><circle cx="110" cy="64" r="6" fill="#c96969"/><circle cx="62" cy="53" r="9" fill="#243832"/><circle cx="82" cy="53" r="9" fill="#243832"/><path d="M66 35h12" stroke="#50655c" strokeWidth="4" strokeLinecap="round"/></svg></button><div className="quest-note"><span className="mono">SIDE QUEST</span><b>Life outside<br/>the artboard.</b><span className="mono">PRESS TO PLAY</span></div></aside>
    <div className="folder-heading"><span className="mono">OPEN A FOLDER</span><span className="small-line"/><span className="mono muted">CLICK TO EXPLORE</span></div>
    <div className="folder-grid">{categories.map(cat=>{const meta=folderMeta[cat];const first=cat==='Branding'?projects.find(p=>p.id==='saccura-brand')!:projects.find(p=>p.category.includes(cat))!;return <button key={cat} className="folder-tile" style={{'--folder':meta.color,'--light':meta.light} as React.CSSProperties} onClick={()=>openArchive(cat)} aria-label={'Open '+cat+' folder'}><div className="folder-art"><div className="folder-back"/><div className="folder-paper paper-two"/><div className="folder-paper preview-paper"><img src={first.image} alt=""/></div><div className="folder-front"><span className="folder-glint"/><span className="folder-icon"><Icon name={meta.icon} size={30}/></span><span className="folder-label mono">{meta.code}</span></div></div><div className="folder-caption"><b>{cat}</b><span>{projects.filter(p=>p.category.includes(cat)).length} {projects.filter(p=>p.category.includes(cat)).length===1?'file':'files'}</span></div></button>})}</div>
    <div className="hero-edge mono"><span>DESIGNED TO BE EXPLORED.</span><span>SCROLL FOR MORE ↓</span></div>
   </section>
   <section id="work" className="section paper">
    <div className="section-head"><div><span className="section-label mono"><Icon name="folder" size={15}/> SELECTED WORK</span><h2>Good work.<br/>Good stories.</h2></div><p>From brand identities to packaging and websites, here's a look at what I’ve been making.</p></div>
    <div className="window featured"><div className="window-top"><div className="window-dots"><i/><i/><i/></div><span className="mono">PROJECT_VIEWER / {String(selected+1).padStart(2,'0')}</span><div className="window-actions"><button aria-label="Previous featured project" onClick={()=>setSelected((selected+featured.length-1)%featured.length)}><Icon name="left" size={18}/></button><button aria-label="Next featured project" onClick={()=>setSelected((selected+1)%featured.length)}><Icon name="right" size={18}/></button></div></div>
    <div className="feature-body"><button className="feature-image" style={{background:f.tone}} onClick={()=>openProject(f)} aria-label={'Read '+f.name}><img src={f.image} alt={f.name+' design showcase'}/></button><div className="feature-text"><span className="mono small">PROJECT FILE / {f.category.join(' • ').toUpperCase()}</span><h3>{f.name}</h3><p>{f.description}</p><div className="role"><span className="mono">MY ROLE</span><b>{f.role}</b></div><div className="tags">{f.category.map(c=><span key={c}>{c}</span>)}</div><button className="primary" onClick={()=>openProject(f)}>View project <Icon name="folder" size={18}/></button></div></div>
    <div className="window-bottom"><div className="pager">{featured.map((p,i)=><button key={p.id} aria-label={'Show '+p.name} aria-pressed={i===selected} onClick={()=>setSelected(i)}/>)}</div><button className="text-btn" onClick={()=>openArchive()}>Open all project files <Icon name="grid" size={17}/></button></div></div>
   </section>
   <section id="about" className="section paper">
    <div className="section-head"><div><span className="section-label mono"><Icon name="person" size={15}/> ABOUT ME</span><h2>More than<br/>pixels & paper.</h2></div><p>I like mixing creative ideas with real-world thinking, from a first sketch to the final experience.</p></div>
    <div className="about-grid"><div className="window id-window"><div className="window-top"><div className="window-dots"><i/><i/><i/></div><span className="mono">PROFILE.EXE</span></div><div className="id-body"><img src="./media/portrait.webp" alt="Saurabh Setia portrait"/><div><h3>Saurabh Setia</h3><p>Creative strategist, designer & packaging enthusiast.</p><span className="stat-tag"><Icon name="check" size={15}/> OPEN TO REMOTE WORK</span></div></div><div className="skills">{['Packaging technology','Creative strategy','Brand identity','Digital design'].map(s=><span key={s}>{s}</span>)}</div></div>
     <div className="window chat-window"><div className="window-top"><div className="window-dots"><i/><i/><i/></div><span className="mono">ASK_SAURABH</span></div><div className="chat-body"><div className="chat-question">{questions[answer][0]}</div><p className="chat-response">{questions[answer][1]}</p><span className="mono muted">Choose a question</span><div className="question-list">{questions.map((q,i)=><button key={q[0]} className={answer===i?'chosen':''} onClick={()=>setAnswer(i)}>{q[0]}</button>)}</div></div></div></div>
   </section>
   <section id="play" className="section paper">
    <div className="section-head"><div><span className="section-label mono"><Icon name="game" size={15}/> AFTER HOURS</span><h2>Side quests.</h2></div><p>Games, poster explorations, packaging experiments and the stuff that makes creativity fun.</p></div>
    <div className="play-grid"><div className="retro"><div className="retro-screen"><div className="scanlines"/><div className="pixel-icon"><Icon name="game" size={74}/></div><span className="mono">INSERT COIN?</span><strong>Creative<br/>playground</strong><p>Small ideas. Big curiosity.</p><button onClick={()=>{setFun(!fun);setFound([])}} className="play-btn">{fun?'Exit game':'Start a mini quest'}</button></div><div className="retro-footer"><span className="mono">SS / 01</span><i/><i/><i/></div></div>
     <div className="window quest-window"><div className="window-top"><div className="window-dots"><i/><i/><i/></div><span className="mono">QUEST_LOG</span><span className="mono">{found.length}/3</span></div><div className="quest-inner"><h3>{found.length===3?'Quest complete!':fun?'Find the three design tokens.':'Play when you’re ready.'}</h3><p>{found.length===3?'Achievement unlocked: Curious Explorer.':fun?'Tap the three collectible tiles to unlock a badge.':'The playground will grow with artwork and personal experiments. Try this small interaction for now.'}</p><div className="tokens">{[0,1,2].map((x)=><button key={x} className={found.includes(x)?'collected':''} disabled={!fun||found.includes(x)} aria-label={'Collect token '+(x+1)} onClick={()=>setFound(v=>[...v,x])}><Icon name={(['box','cursor','layers'] as IconName[])[x]} size={36}/><span className="mono">{found.includes(x)?'GOT IT':'TOKEN '+(x+1)}</span></button>)}</div><div className="progress"><div style={{width:found.length/3*100+'%'}}/></div></div></div></div>
   </section>
   <section id="contact" className="contact section paper"><span className="section-label mono"><Icon name="mail" size={15}/> CONTACT</span><div className="contact-content"><div><h2>Let's make<br/>something good<span>.</span></h2><p>Open to creative projects and remote design opportunities.</p></div><a className="primary" href="mailto:hello@socialbuddystudios.com">Contact me via studio <Icon name="mail" size={19}/></a></div><div className="footer mono"><span>MADE WITH CURIOSITY · SAURABH SETIA</span><span>WORKSPACE V.01</span></div></section>
  </main>
  <nav className="dock" aria-label="Desktop dock">{navigation.map((n,i)=><button key={n.id} onClick={()=>navigate(n.id)} className={'dock-item '+(active===n.id?'active':'')} title={n.name} aria-label={n.name}><span className={'dock-icon dock-'+i}><Icon name={n.icon} size={25}/></span><span>{n.name}</span></button>)}</nav>
  <dialog ref={dialog} onClose={()=>setModal(null)} onCancel={e=>{e.preventDefault();setModal(null)}} onClick={e=>{if(e.target===dialog.current)setModal(null)}} className="dialog" aria-label={modal==='archive'?'Project explorer':'Project details'}><div className="window-top"><div className="window-dots"><i/><i/><i/></div><span className="mono">{modal==='archive'?'PROJECT_EXPLORER':'PROJECT_FILE'}</span><button className="close" aria-label="Close project window" onClick={()=>setModal(null)}><Icon name="x" size={21}/></button></div>
  {modal==='archive'?<div className="archive"><div className="archive-top"><h2>Project files</h2><label className="search"><Icon name="search" size={18}/><input aria-label="Search projects" placeholder="Search projects" value={query} onChange={e=>setQuery(e.target.value)}/></label></div><div className="archive-tabs">{(['All',...categories] as Category[]).map(c=><button key={c} className={category===c?'chosen':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="archive-grid">{list.map(p=><button key={p.id} onClick={()=>openProject(p)} className="archive-card"><img src={p.image} alt=""/><div><b>{p.name}</b><span>{p.category.join(' · ')}</span></div></button>)}</div>{list.length===0&&<p className="empty">No files match your search.</p>}</div>:modal==='project'?<div className="project-modal"><button className="text-btn back" onClick={()=>setModal('archive')}><Icon name="left" size={18}/> Back to files</button><div className="project-modal-grid"><img src={project.image} alt={project.name+' showcase'}/><div><span className="mono small">{project.category.join(' · ')}</span><h2>{project.name}</h2><p>{project.description}</p><div className="role"><span className="mono">MY ROLE</span><b>{project.role}</b></div><a className="primary" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel}</a><p className="muted small">Full personal case study to be developed after homepage approval.</p></div></div></div>:null}
  </dialog>
 </div>
}
createRoot(document.getElementById('root')!).render(<App/>);
