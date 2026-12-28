import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {projects,type Project} from './projects';
import './styles.css';

type Tab='about'|'work'|'archive'|'contact';
const nav:Tab[]=['about','work','archive','contact'];
type Route={tab:Tab;project?:string};
function route():Route {
 const [tab,id]=location.hash.replace(/^#\/?/,'').split('/');
 return {tab:nav.includes(tab as Tab)?tab as Tab:'about',project:tab==='work'?id:undefined};
}
function go(tab:Tab,project?:string){location.hash=tab+(project?'/'+project:'')}
const disciplines=[
 {name:'Brand identity',text:'Ideas made visible. From identity and visual systems to the way a brand speaks.',image:'./media/brand.webp',tone:'#5e7750'},
 {name:'Packaging design',text:'Thoughtful structures, graphics and materials that make the product experience better.',image:'./media/packaging.webp',tone:'#986c44'},
 {name:'Digital design',text:'Responsive websites and digital experiences shaped around how people actually use them.',image:'./media/website.webp',tone:'#496d75'},
 {name:'Creative strategy',text:'Campaign ideas, content and visual storytelling designed to make people take notice.',image:'./media/campaign.webp',tone:'#777056'}
];
const brands=[
 {name:'Saccura Global',label:'Branding & website',image:'./media/brand.webp'},
 {name:'Dream Bench',label:'Brand identity & packaging',image:'./media/packaging.webp'},
 {name:'Four Square',label:'Creative & social content',image:'./media/campaign.webp'},
 {name:'Luna Kor',label:'Visual identity',image:'./media/luna.webp'}
];
const archive=[
 {name:'Doctor Doom',label:'Poster exploration',image:'./media/doom.webp',color:'#b9cd79',text:'A fan-made character poster exploring texture, contrast and bold typography.'},
 {name:'Soulmates',label:'Cinematic colour',image:'./media/soulmates.webp',color:'#eaa2a9',text:'An independent fan-made poster inspired by the last dance of Steve Rogers and Peggy Carter.'},
 {name:'Soulmates II',label:'Monochrome study',image:'./media/soulmates-mono.webp',color:'#b2c2bd',text:'An alternate colour treatment for the same poster, balancing monochrome imagery with a warm gradient.'}
];
function Arrow({back=false}:{back?:boolean}){return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{back?<><path d="m14 6-6 6 6 6"/><path d="M8 12h12"/></>:<><path d="m10 6 6 6-6 6"/><path d="M4 12h12"/></>}</svg>}
function Paper({children,className='',onClick,label}:{children:React.ReactNode;className?:string;onClick?:()=>void;label?:string}){
 return onClick?<button className={'paper-cut '+className} onClick={onClick} aria-label={label}>{children}</button>:<div className={'paper-cut '+className}>{children}</div>
}
function About(){
 const [flip,setFlip]=useState(false),[service,setService]=useState(1),[brand,setBrand]=useState(0),[center,setCenter]=useState(0);
 const d=disciplines[service],b=brands[brand],recent=projects[0];
 const centerpiece=[{src:'./media/paper-object.webp',caption:'A little bit of everything.'},{src:'./media/packaging.webp',caption:'Design for the real world.'},{src:'./media/website.webp',caption:'Ideas made interactive.'}];
 return <div className="about-page">
   <div className="profile-piece">
    <Paper className={'portrait-paper '+(flip?'flipped':'')} onClick={()=>setFlip(!flip)} label={flip?'Show portrait':'Tell me about Saurabh'}>
     {!flip?<><span className="paper-title">Who am I?</span><div className="portrait-window"><img src="./media/portrait.webp" alt="Saurabh Setia"/></div><div className="small-row"><span>Designer.</span><span>Curious human.</span></div></>:<div className="bio-back"><span className="paper-title">Saurabh Setia</span><p>Design, strategy, printing & packaging technology. I enjoy finding a way to make an idea work in the real world.</p><span className="paper-caption">Tap to turn over</span></div>}
    </Paper><span className="caption-hand">tap to flip</span>
   </div>
   <div className="services-piece"><span className="scribble">What do I do? <svg viewBox="0 0 52 29" aria-hidden="true"><path d="M2 8C22-6 46 7 46 24m-7-4 7 7 4-11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></span>
    <div className="paper-stack"><span className="sheet one"/><span className="sheet two"/><Paper className="service-paper" onClick={()=>setService((service+1)%disciplines.length)} label={'Next creative discipline, currently '+d.name}><div className="paper-service-top" style={{background:d.tone}}><span className="paper-title">{d.name}</span><p>{d.text}</p></div><img src={d.image} alt={d.name+' example'} className="service-image"/><div className="paper-caption"><span>{service+1} / {disciplines.length}</span><span>Tap to shuffle <Arrow/></span></div></Paper></div>
   </div>
   <div className="centerpiece">
    <div className="center-name"><h1>Saurabh Setia</h1><p>Brand, Packaging &amp; Digital Designer</p></div>
    <button className={'hero-object object-'+center} onClick={()=>setCenter((center+1)%centerpiece.length)} aria-label="Cycle creative objects"><img src={centerpiece[center].src} alt={centerpiece[center].caption}/><span className="object-hint">tap to explore</span></button>
    <div className="center-copy"><p>I bring ideas to life through thoughtful branding, packaging and digital experiences.</p><p>Curiosity, strategy and a little bit of play are at the heart of everything I make.</p><button className="primary-link" onClick={()=>go('contact')}>Get in touch <Arrow/></button></div>
   </div>
   <div className="clients-piece"><div className="paper-stack"><span className="sheet one"/><span className="sheet two"/><Paper className="client-paper" onClick={()=>setBrand((brand+1)%brands.length)} label={'Next selected brand, currently '+b.name}><span className="paper-title">Selected<br/>brands</span><img src={b.image} alt={b.name+' showcase'}/><b>{b.name}</b><span className="paper-caption">{b.label} · {brand+1}/{brands.length}</span></Paper></div><span className="scribble right-note">Brands &amp; projects <svg viewBox="0 0 52 29" aria-hidden="true"><path d="M2 24C31 33 42 18 43 3m-8 6 8-7 7 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></span></div>
   <div className="recent-piece"><Paper className="recent-paper" onClick={()=>go('work',recent.id)} label={'Open '+recent.name+' project'}><div className="recent-header"><span className="paper-title">Recent<br/>work</span><span className="fold-icon" aria-hidden="true">▱</span></div><img src={recent.image} alt={recent.name+' website'}/><span className="paper-caption">Saccura Global / Website <Arrow/></span></Paper></div>
  </div>
}
function PageTitle({title,sub}:{title:string;sub?:string}){return <div className="page-title"><div><h1>{title}</h1>{sub&&<p>{sub}</p>}</div><div className="signature"><b>Saurabh Setia</b><span>Brand, Packaging &amp; Digital Designer</span></div></div>}
function Work({active}:{active?:string}){
 const project=projects.find(x=>x.id===active);
 if(project)return <div className="work-page"><PageTitle title="Work"/><div className="grid-paper case-page"><button className="back" onClick={()=>go('work')}><Arrow back/> All projects</button><div className="case-layout"><article className="case-note"><h2>{project.name}</h2><div className="tags">{project.category.map(c=><span key={c}>{c}</span>)}</div><h3>Overview</h3><p>{project.description}</p><h3>My role</h3><p>{project.role}</p><h3>Project</h3><p>This is a preview of the project. The detailed personal case study will be developed after the portfolio design is approved.</p><a className="primary-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <Arrow/></a></article><img className="case-image" src={project.image} alt={project.name+' artwork'}/></div><button className="next-file" onClick={()=>go('work',projects[(projects.indexOf(project)+1)%projects.length].id)}>Next project <Arrow/></button></div></div>;
 return <div className="work-page"><PageTitle title="Work" sub="A selection of the things I've made."/><div className="grid-paper work-grid">{projects.map(p=><button key={p.id} className="project-card" onClick={()=>go('work',p.id)} aria-label={'Open '+p.name+' project'}><div className="folder"><div className="folder-back"/><div className="folder-page behind"/><div className="folder-page cover"><img src={p.image} alt=""/></div><div className="folder-front"/><div className="paperclip"/></div><b>{p.name}</b><div className="tags">{p.category.map(c=><span key={c}>{c}</span>)}</div></button>)}</div><div className="side-label left-label">DESIGN • THINK • MAKE</div><div className="side-label right-label">SELECTED PROJECTS</div></div>
}
function Archive(){
 const [index,setIndex]=useState(0);const item=archive[index];
 return <div className="archive-page"><aside className="archive-sidebar"><h1>Archive</h1><p>A little bit of everything else.</p><div className="archive-bio"><b>Saurabh Setia</b><span>Brand, Packaging &amp; Digital Designer</span><p>Outside client work, I like experimenting with visual storytelling, gaming and personal creative concepts.</p></div></aside><section className="archive-stage"><div className="television"><div className="tv-screen"><img key={item.image} src={item.image} alt={item.name+' fan-made poster'}/></div><div className="tv-side"><div className="speaker"/><button onClick={()=>setIndex((index+archive.length-1)%archive.length)} aria-label="Previous archive piece" className="dial"><Arrow back/></button><button onClick={()=>setIndex((index+1)%archive.length)} aria-label="Next archive piece" className="dial"><Arrow/></button><span className="tv-brand">SS / ARCHIVE</span></div></div><div className="archive-description"><b>{item.name}</b><p>{item.text}</p></div><div className="disc-row">{archive.map((a,i)=><button className={'disc-button '+(index===i?'selected':'')} key={a.name} onClick={()=>setIndex(i)} aria-pressed={index===i}><span className="disc" style={{'--disc':a.color} as React.CSSProperties}><i/></span><b>{a.name}</b><span>{a.label}</span></button>)}</div></section></div>
}
function Contact(){
 const [copied,setCopied]=useState(false);
 const [positions,setPositions]=useState<Record<number,{x:number;y:number}>>({});
 const dragging=useRef<{idx:number;x:number;y:number;fromX:number;fromY:number}|null>(null);
 const stage=useRef<HTMLDivElement>(null);
 const [prepared,setPrepared]=useState(false);
 const address='hello@socialbuddystudios.com';
 async function copy(){
  try{await navigator.clipboard.writeText(address);setCopied(true);setTimeout(()=>setCopied(false),2000)}catch{setCopied(false)}
 }
 function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();const data=new FormData(e.currentTarget);
  const subject=String(data.get('service')||'Portfolio enquiry');
  const body='Hello Saurabh,\n\n'+String(data.get('message'))+'\n\n'+String(data.get('name'))+'\n'+String(data.get('email'));
  window.location.href='mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);setPrepared(true)
 }
 const stickers=[{text:'IDEAS FIRST',icon:'✳',tone:'#6a8e59'},{text:'MADE OF PAPER',icon:'▱',tone:'#ddb164'},{text:'MAKE IT WORK',icon:'+',tone:'#d3d7be'},{text:'CTRL + CREATE',icon:'⌘',tone:'#b6c9c1'},{text:'THINK. DESIGN. MAKE.',icon:'✎',tone:'#e0b69c'}];
 return <div className="contact-split"><aside className="contact-sidebar"><h1>Contact</h1><p>Need thoughtful design? Looking for a creative partner? Let’s make it happen.</p><div className="email-copy"><a href={'mailto:'+address}>{address}</a><button onClick={copy}>{copied?'Copied!':'Copy'}</button></div><div className="contact-bottom"><span>India · Open to remote opportunities</span><a href="https://socialbuddystudios.com/" target="_blank" rel="noreferrer">Social Buddy Studios</a></div></aside><div className="contact-canvas grid-paper" ref={stage}>
  <form className="contact-form paper-cut" onSubmit={submit}><label>Name<input name="name" required placeholder="Your name" autoComplete="name"/></label><label>Email<input type="email" name="email" required placeholder="your@email.com" autoComplete="email"/></label><label>What are you looking for?<select name="service" defaultValue="" required><option value="" disabled>Select…</option><option>Brand identity</option><option>Packaging design</option><option>Website / UI/UX</option><option>Creative campaign</option><option>Remote role or collaboration</option><option>Something else</option></select></label><label>Message<textarea required name="message" rows={4} placeholder="Tell me a bit about your project."/></label><button className="form-submit" type="submit">Prepare email <Arrow/></button><span className="form-note">{prepared?'Your email draft was opened in your mail app.':'Opens your email app with the message ready to send.'}</span></form>
  {stickers.map((st,i)=><button className={'drag-sticker sticker-'+i} key={st.text} aria-label={'Move '+st.text+' paper cutout'} style={{'--sticker':st.tone,transform:`translate(${positions[i]?.x||0}px,${positions[i]?.y||0}px) rotate(${[-8,11,-4,9,-12][i]}deg)`} as React.CSSProperties} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);dragging.current={idx:i,x:e.clientX,y:e.clientY,fromX:positions[i]?.x||0,fromY:positions[i]?.y||0}}} onPointerMove={e=>{const drag=dragging.current;const box=stage.current?.getBoundingClientRect();if(!drag||drag.idx!==i||!box)return;const el=e.currentTarget.getBoundingClientRect();const dx=e.clientX-drag.x,dy=e.clientY-drag.y;const nextX=drag.fromX+dx,nextY=drag.fromY+dy;const cur=positions[i]||{x:0,y:0};setPositions(v=>({...v,[i]:{x:Math.max(cur.x+box.left-el.left+8,Math.min(cur.x+box.right-el.right-8,nextX)),y:Math.max(cur.y+box.top-el.top+8,Math.min(cur.y+box.bottom-el.bottom-8,nextY))}}))}} onPointerUp={()=>{dragging.current=null}} onPointerCancel={()=>{dragging.current=null}} onKeyDown={e=>{const d=({ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]} as Record<string,number[]>)[e.key];if(d){e.preventDefault();setPositions(v=>({...v,[i]:{x:Math.max(-100,Math.min(100,(v[i]?.x||0)+d[0])),y:Math.max(-100,Math.min(100,(v[i]?.y||0)+d[1]))}}))}}}><span>{st.icon}</span><b>{st.text}</b></button>)}
  <div className="drag-note">Drag the paper cutouts <button onClick={()=>setPositions({})}>Reset</button></div></div></div>
}

function App(){
 const [r,setRoute]=useState(route);
 useEffect(()=>{const change=()=>setRoute(route());window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[]);
 useEffect(()=>{document.querySelector('.canvas-content')?.scrollTo(0,0)},[r.tab,r.project]);
 return <main className="workspace"><a href="#work" className="skip-link">Skip to work</a><nav className="file-tabs" aria-label="Portfolio pages">{nav.map(name=><button key={name} className={r.tab===name?'active':''} onClick={()=>go(name)} aria-current={r.tab===name?'page':undefined}>{name[0].toUpperCase()+name.slice(1)}</button>)}</nav><div className="portfolio-canvas"><div className={'canvas-content '+r.tab}>{r.tab==='about'?<About/>:r.tab==='work'?<Work active={r.project}/>:r.tab==='archive'?<Archive/>:<Contact/>}</div></div></main>
}
createRoot(document.getElementById('root')!).render(<App/>);
