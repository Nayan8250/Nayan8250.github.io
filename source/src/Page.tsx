import {useEffect,useRef,useState} from 'react'
import {BookOpen,Download,FileText,Cpu,SlidersHorizontal,Share2,Menu,X,LockKeyhole,MapPin,GraduationCap,Radio,FlaskConical,Copy,Check,Grid2X2,Link2,Orbit} from 'lucide-react'
import {projects} from './research'
import {type Entry} from './archive'
import {Wave} from './Wave'
function CV(){return <a className="btn cv" href="/Nayan_Das_Academic_CV.pdf" target="_blank" rel="noopener noreferrer"><FileText size={18}/>View CV</a>}
const archiveHost="https://nayan-das.sudipta-bhun-3416.chatgpt.site"
const portraitURL=(v:string)=>archiveHost+'/profile.jpg'+(v==='original'?'':'?v='+encodeURIComponent(v))
const nav=['Home','Research','Publications','About']
const signin=archiveHost+"/signin-with-chatgpt?return_to=%2F%3Fmanage%3D1%23archive"
const linkedin="https://www.linkedin.com/in/nayan-das-254776293/"
function Logo(){return <a className="brand" href="#home"><img src="/favicon.svg" alt=""/>Nayan Das</a>}
const studies:Entry[]=[{"id": "study-lab-notes", "title": "Selected laboratory notes", "description": "October to December 2026 · Measurements, FPGA timing and bench checks.", "visible": true, "date": "2026-12-25", "name": "lab-notes.pdf", "digest": "aec6fa5f82c8a46fcc6dc70819a356e876954c9de957468117b2a29eb4e5a68f", "category": "Reports", "size": 2923, "link": ""}, {"id": "study-precision", "title": "Coarse + Fine Precision PLL and Allan deviation", "description": "6 pages · Controller design, 20-hour frequency records and short-term stability.", "visible": true, "date": "2026-12-25", "name": "precision.pdf", "digest": "8741df3b81e31b10a4a7eb30248b6fb63aab77470b23e85c98d7460da8975774", "category": "Reports", "size": 576596, "link": ""}, {"id": "study-rin", "title": "Laser relative intensity noise", "description": "7 pages · Optical setup, multi-decimation acquisition and noise spectra from 4–5 October.", "visible": true, "date": "2026-12-25", "name": "rin.pdf", "digest": "b6b9c01add2997ff3e72b2bbc79844c4c928476234a7524573544a52dd72d021", "category": "Reports", "size": 527230, "link": ""}, {"id": "study-spectra", "title": "Five-band noise spectra", "description": "Provisional plot · Laser, detector and digitizer from 1 Hz to 1 MHz.", "visible": true, "date": "2026-12-25", "name": "spectra.pdf", "digest": "63ff5a15e0cb684e88ed76812e99954d80e8d6b776cff155462d71f542852f18", "category": "Reports", "size": 33241, "link": ""}, {"id": "study-laser", "title": "Laser noise at 1–100 Hz", "description": "Provisional plot · DC-referred spectrum of the illuminated detector.", "visible": true, "date": "2026-12-25", "name": "laser.pdf", "digest": "335951f8ff4beff870476f194d46172ce45c6a726bed60c8550a1e88d790f11d", "category": "Reports", "size": 28482, "link": ""}]
const url=(file:Entry)=>studies.includes(file)?"/research/"+file.name+"?v=lab2":archiveHost+'/api/archive?id='+encodeURIComponent(file.id)
export default function Page(){
 const [active,setActive]=useState('Home'),[menu,setMenu]=useState(false),[all,setAll]=useState(false),[modal,setModal]=useState(''),[idx,setIdx]=useState(0)
 const [portrait,setPortrait]=useState('original')
 const [items,setItems]=useState<Entry[]>([]),[copied,setCopied]=useState(false)
 const generation=useRef(0)
 const dialog=useRef<HTMLDialogElement>(null)
 async function refresh(){
  const seq=++generation.current
  const controller=new AbortController()
  const timer=setTimeout(()=>controller.abort(),12000)
  try{
   const r=await fetch(archiveHost+'/api/archive?catalog=public',{mode:'cors',credentials:'omit',cache:'no-store',signal:controller.signal})
   if(!r.ok)throw Error()
   const a=await r.json()
   if(!Array.isArray(a.items))throw Error()
   if(seq!==generation.current)return
   setPortrait(a.portrait)
   setItems([...studies,...a.items.filter((f:Entry)=>f.visible===true)])
  }catch{if(seq===generation.current){setItems(studies)}}
  finally{clearTimeout(timer)}
 }
 useEffect(()=>{
  refresh()
  const focus=()=>{if(!document.hidden)refresh()}
  document.addEventListener('visibilitychange',focus)
  if(location.hash==='#projects'){setAll(true);location.replace('#research')}
  if(location.hash==='#contact')location.replace('#about')
  const update=()=>{const current=nav.filter(n=>(document.getElementById(n.toLowerCase())?.getBoundingClientRect().top??1000)<140).pop()
  setActive(window.innerHeight+window.scrollY>=document.body.scrollHeight-5?'About':current||'Home')}
  update();window.addEventListener('scroll',update);return ()=>{window.removeEventListener('scroll',update);document.removeEventListener('visibilitychange',focus)}
 },[])
 useEffect(()=>{if(modal){dialog.current?.showModal();document.body.style.overflow='hidden'}else{dialog.current?.close();document.body.style.overflow='';setCopied(false)}},[modal])
 const project=projects[idx],related=items.find(f=>f.name===project.file)
 function openProject(i:number){setIdx(i);setModal('project')}
 function share(){setMenu(false);setModal('share')}
 const site="https://nayan8250.github.io/"
 const download=(item:Entry)=>/\.pdf$/i.test(item.name)?<a className="btn download" aria-label={'View '+item.name+' (new tab)'} href={url(item)+(studies.includes(item)?'':'&view=1')} target="_blank" rel="noopener noreferrer"><FileText size={17}/>View PDF</a>:<a className="btn download" download={item.name} aria-label={'Download '+item.name} href={url(item)}><Download size={17}/>Download</a>
 return <>
 <header><div className="wrap bar" onClick={e=>{if((e.target as Element).closest('a'))setMenu(false)}}><Logo/><nav className={menu?'opened':''}>{nav.map(n=><a key={n} className={active===n?'active':''} href={'#'+n.toLowerCase()}>{n}</a>)}</nav><button className="btn share" onClick={share} aria-label="Share profile"><Share2 size={16}/><span>Share</span></button><button aria-label="Toggle navigation" aria-expanded={menu} className="menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div></header>
 <main>
 <section id="home"><Wave/><div className="wrap hero"><div className="overline"><MapPin size={16}/> IUCAA, Pune · India</div>
 <div className="nameLine">{portrait&&<a className="headshot" href="#about" aria-label="About Nayan Das"><img alt="Nayan Das" width={104} height={104} src={portraitURL(portrait)} onError={e=>e.currentTarget.parentElement!.hidden=true}/></a>}<h1>Nayan Das<span>.</span></h1></div>
 <div className="role">Gravitational-wave instrumentation</div>
 <p>I build FPGA-based control systems and measure laser noise for precision interferometry.</p>
 <div className="actions"><a className="primary" href="#research"><Orbit/>Explore research</a><CV/></div>
 </div></section>
 <section id="research"><div className="wrap"><article style={{display:"flex",alignItems:"center",flexWrap:"wrap",gap:"16px",padding:"20px",border:"1px solid #305466",borderRadius:14,background:"#102234",marginBottom:14}}>
  <div style={{flex:"1 1 320px"}}><h3>Laboratory Automation</h3><p style={{margin:"6px 0 0",color:"#b1bfd2"}}>Python and PySide6 tools for instrument control, PLL experiments and paired Moku measurements. Try the simulation with sample data.</p></div>
  <a href="/automation/" className="textbtn"><BookOpen size={18}/>Read the full guide</a>
  <a href="/automation/Automation-desktop-source.zip" className="btn download" download="Automation-desktop-source.zip"><Download size={17}/>Download source ZIP</a>
 </article>
 <div dangerouslySetInnerHTML={{__html:"<a href=\"/research/\" style=\"display:block;padding:18px 20px;margin-bottom:30px;border:1px solid #305466;border-radius:14px;background:#102234;color:#91e6dd;font-weight:700\">December 2026 \u00b7 Precision PLL, laser noise plots and lab notes \u2197</a>"}}/>
 <div className="heading"><h2>Selected research</h2><button className="textbtn" onClick={()=>setAll(!all)} aria-expanded={all}><Grid2X2 size={16}/>{all?'Show selected':'View all projects'}</button></div>
 <div className="cards">{projects.slice(0,3).map((p,i)=><button key={p.title} className="card" onClick={()=>openProject(i)}>
 <div className="photo"><img src={'/project'+i+'.webp'} alt=""/><span>{i===0?<Cpu/>:i===1?<FlaskConical/>:<Radio/>}{p.area}</span></div>
 <div className="content"><h3>{p.title}</h3><p>{p.summary}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div></button>)}</div>
 {all&&<div className="extra">{projects.slice(3).map((p,i)=><button key={p.title} onClick={()=>openProject(3+i)}>{i===0?<Cpu/>:<SlidersHorizontal/>}<div><h3>{p.title}</h3><p>{p.summary}</p></div><BookOpen/></button>)}<a className="projectDetail" href="/projects/adaptive-fvc.html"><Radio/><div><h3>Adaptive frequency-to-voltage converter</h3><p>Measuring the signed frequency difference between two radio signals in real time.</p></div><BookOpen/></a></div>}
 </div></section>
 <section id="publications"><div className="wrap">
 <h2>Publications & manuscripts</h2>
 {items.filter(f=>f.category==='Publications'&&f.visible).map(f=><article key={f.id} className="paper"><BookOpen/><div><h3>{f.title}</h3><p>{f.description}</p>{f.link&&<a className="textbtn" href={f.link} target="_blank" rel="noreferrer">Publication link</a>}</div>{download(f)}</article>)}
 <article className="paper"><BookOpen/><div><div className="label">Submitted manuscript · Under review</div><h3>FPGA-Based Digital Phase-Locked Loop and Laser Relative Intensity Noise Characterization</h3><p>Nayan Das (first author) and Dr. Deepak Pandey · ICITIIT 2027</p></div>
 <button className="btn" onClick={()=>setModal('abstract')}><FileText size={17}/>Research summary</button></article>
 </div></section>
 <section id="about"><div className="wrap bio"><div><div className="identity">{portrait&&<img src={portraitURL(portrait)} alt="Nayan Das" width={100} height={100} onError={e=>e.currentTarget.hidden=true}/>}<h2>About me</h2></div>
 <p>My interest in gravitational-wave detectors led me to a practical question. How do we tell a tiny signal from the noise of the instrument measuring it?</p>
 <p>At the Inter-University Centre for Astronomy and Astrophysics in Pune, I’ve been working on optical and control techniques for precision interferometry under Dr. Deepak Pandey. My M.Sc. thesis work supports instrumentation research for LIGO-India.</p>
 <p>Outside the lab, I demonstrate physics experiments to students through the LG Mobile Science Lab.</p>
 <div className="actions"><CV/><a href={linkedin} className="btn" target="_blank" rel="noreferrer"><Link2 size={18}/>LinkedIn</a><a className="btn" href="https://github.com/Nayan8250" rel="noreferrer" target="_blank">GitHub</a></div></div>
 <aside><h3><GraduationCap/>Education</h3><strong>M.Sc. Physics with Astrophysics</strong><p>IUCAA, joint programme with Savitribai Phule Pune University · February 2027 (expected)</p><strong>B.Sc. Physics (Honours)</strong><p>Banwarilal Bhalotia College, Kazi Nazrul University</p></aside></div></section>
 </main>
 <footer><div className="wrap"><Logo/><button className="textbtn" onClick={share}><Share2 size={16}/>Share profile</button><a className="ownerLink" href={signin} target="_blank" rel="noopener noreferrer"><LockKeyhole size={15}/>Owner sign-in</a></div></footer>
 <dialog ref={dialog} onCancel={e=>{e.preventDefault();setModal('')}} onClick={e=>{if(e.target===dialog.current)setModal('')}} aria-label={modal==='project'?project.title:modal}>
 <div className="inside"><button className="close" aria-label="Close" onClick={()=>setModal('')}><X/></button>
 {modal==='project'&&<><div className="label">{project.area}</div><h2>{project.title}</h2>{project.body.map(s=><p key={s}>{s}</p>)}{related&&<div className="related"><strong>{related.name}</strong>{download(related)}</div>}{idx<3&&<small>Project image is an illustration of the equipment.</small>}</>}
 {modal==='abstract'&&<><div className="label">Submitted manuscript · Under review</div><h2>Research summary</h2><p>We use a Red Pitaya STEMlab 125-14 for two experiments in precision interferometry. In the first, we measure fluctuations in helium–neon laser power across several frequency bands and compare them with detector and digitizer backgrounds.</p><p>In the second, a digital feedback loop regulates the phase difference between two radio-frequency generators. We assess their relative stability using an independent phasemeter, noise spectra and overlapping Allan deviation.</p><p>Both experiments depend on independent checks. Electronic noise limits the sensitivity of the optical measurement, while common oscillator drift can remain hidden in a relative phase measurement.</p><small>Submitted to ICITIIT 2027 in October 2026; currently under review. Not accepted or published.</small></>}
 {modal==='share'&&<><h2>Share profile</h2><p>Anyone with this link can view the portfolio and download public files.</p><input aria-label="Profile link" value={site} readOnly onFocus={e=>e.target.select()}/><div className="actions"><button className="primary" onClick={async()=>{try{await navigator.clipboard.writeText(site);setCopied(true)}catch{const el=dialog.current!.querySelector('input')!;el.select();setCopied(document.execCommand('copy'))}}}>{copied?<Check/>:<Copy/>}{copied?'Link copied':'Copy link'}</button>{typeof navigator.share==='function'&&<button className="btn" onClick={()=>navigator.share({url:site,title:document.title}).catch(()=>{})}><Share2/>Share</button>}</div></>}
 </div></dialog>
 </>
}
