"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {Search,ArrowRight,ShieldCheck,Zap,LockKeyhole,FileText,FileImage,Code2,Calculator,Globe2,Palette,Mail,CalendarDays,QrCode,Crown,Flame,ChevronRight,Image as ImageIcon,CheckCircle2,House,ArrowUpRight} from "lucide-react";
import {tools} from "@/data/tools";

const categories=[
 {name:"Writing Tools",sub:"Improve your writing",filter:"Writing",icon:FileText,color:"blue"},
 {name:"PDF Tools",sub:"Manage your PDFs",filter:"PDF",icon:FileImage,color:"red"},
 {name:"Image Tools",sub:"Edit & optimize images",filter:"Image",icon:ImageIcon,color:"teal"},
 {name:"Developer Tools",sub:"For developers",filter:"Developer",icon:Code2,color:"purple"},
 {name:"SEO Tools",sub:"Grow your website",filter:"SEO",icon:Search,color:"green"},
 {name:"Calculators",sub:"Quick calculations",filter:"Calculators",icon:Calculator,color:"orange"},
 {name:"Security Tools",sub:"Keep your data safe",filter:"Security",icon:LockKeyhole,color:"violet"},
 {name:"QR Tools",sub:"Generate QR codes",filter:"Productivity",icon:QrCode,color:"cyan"},
 {name:"Productivity Tools",sub:"Work smarter",filter:"Productivity",icon:CalendarDays,color:"blue"},
 {name:"Design Tools",sub:"Create beautiful designs",filter:"Image",icon:Palette,color:"lime"},
 {name:"Email Tools",sub:"Manage your emails",filter:"Email",icon:Mail,color:"pink"},
 {name:"Date & Time",sub:"Time utilities",filter:"Calculators",icon:CalendarDays,color:"violet"},
];
const trending=["image-compressor","word-counter","json-formatter"];
export default function Home(){
 const[q,setQ]=useState("");const[c,setC]=useState("All");
 const shown=useMemo(()=>tools.filter(t=>(c==="All"||t.category===c)&&(`${t.name} ${t.description} ${t.category}`).toLowerCase().includes(q.toLowerCase())),[q,c]);
 const popular=trending.map(slug=>tools.find(t=>t.slug===slug)!).filter(Boolean);
 const choose=(filter:string)=>{setC(filter);setQ("");document.getElementById("all-tools")?.scrollIntoView({behavior:"smooth",block:"start"});};
 return <main>
  <section className="hero-stage">
   <div className="hero-glow hero-glow-a"/><div className="hero-glow hero-glow-b"/>
   <div className="container hero-layout">
    <div className="hero-copy">
     <div className="hero-badge"><span>✦</span> Fast · Free · Secure</div>
     <h1>Everything You Need,<br/><span className="hero-gradient">All in One Place.</span></h1>
     <p>Powerful online tools to boost your productivity,<br className="desktop-break"/> save time and get more done.</p>
     <form className="hero-search" onSubmit={e=>{e.preventDefault();setC("All");document.getElementById("all-tools")?.scrollIntoView({behavior:"smooth"});}}>
      <Search size={23}/><input aria-label="Search for a tool" placeholder="Search for a tool..." value={q} onChange={e=>setQ(e.target.value)}/><button type="submit">Search</button>
     </form>
     <div className="hero-benefits"><span><Zap size={17} className="yellow"/> Lightning Fast</span><span><ShieldCheck size={18} className="mint"/> 100% Secure</span><span><LockKeyhole size={16} className="coral"/> No Signup Required</span></div>
    </div>
    <div className="hero-art" aria-label="Illustration of USToolkit running on a laptop">
     <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
     <div className="float-tool float-pdf"><FileImage size={30}/><b>PDF</b></div><div className="float-tool float-image"><ImageIcon size={32}/></div><div className="float-tool float-code"><Code2 size={30}/></div><div className="float-tool float-qr"><QrCode size={30}/></div><div className="float-tool float-calc"><Calculator size={31}/></div>
     <div className="laptop-screen"><div className="screen-glow"><div className="bolt-mark"><Zap size={43} fill="currentColor"/></div><strong>USToolkit</strong><small>Work Smarter, Not Harder</small></div></div>
     <div className="laptop-base"><div className="keyboard-lines"/><div className="trackpad"/></div>
    </div>
   </div>
  </section>
  <section className="category-section" id="categories"><div className="container">
   <div className="section-title-row"><h2><i/>Explore Our Tools</h2><button className="text-link" onClick={()=>{setC("All");setQ("");document.getElementById("all-tools")?.scrollIntoView({behavior:"smooth"});}}>Browse All Tools <ArrowRight size={17}/></button></div>
   <div className="category-tiles">{categories.map(item=>{const Icon=item.icon;return <button className="category-tile" key={item.name} onClick={()=>choose(item.filter)}><span className={`category-icon ${item.color}`}><Icon size={27}/></span><span className="category-copy"><b>{item.name}</b><small>{item.sub}</small></span><span className="category-arrow"><ArrowRight size={16}/></span></button>})}</div>
  </div></section>
  <section className="feature-row container">
   <div className="feature-card trending-card"><div className="feature-heading"><h3><Flame size={20} fill="#ff9e22"/> Trending Tools</h3><a href="#all-tools">View All <ArrowRight size={14}/></a></div>
    {popular.map((t,i)=>{const Icon=t.icon;return <Link href={`/tools/${t.slug}`} className="trend-item" key={t.slug}><span className={`trend-number n${i+1}`}>{i+1}</span><span className="trend-icon"><Icon size={21}/></span><b>{t.name}</b><em className={i===0?"popular-label":"free-label"}>{i===0?"Popular":"Free"}</em><ChevronRight size={19} className="trend-chevron"/></Link>})}
   </div>
   <div className="premium-banner"><div className="premium-copy"><div className="premium-title"><Crown size={28} fill="currentColor"/> Go Premium, Unlock More!</div><p>Get advanced features, remove ads,<br/> and enjoy a faster experience.</p><Link href="/pricing" className="premium-button">View Premium Plans <ArrowRight size={17}/></Link></div><div className="premium-perks"><span><CheckCircle2/> No Ads</span><span><CheckCircle2/> Batch Processing</span><span><CheckCircle2/> Advanced Features</span><span><CheckCircle2/> Priority Support</span></div><div className="crown-art"><Crown size={100} strokeWidth={1.25}/></div></div>
   <div className="feature-card trusted-card"><div className="trust-shield"><ShieldCheck size={29}/></div><h3>Trusted By Millions</h3><p>Join millions of users worldwide</p><div className="brand-cloud"><b>Google</b><b>▦ Microsoft</b><b>∞ Meta</b><b>⌂ Zillow</b><b>airbnb</b><b>stripe</b></div></div>
  </section>
  <section className="container all-tools-section" id="all-tools"><div className="section-title-row"><div><h2><i/>All Online Tools</h2><p className="section-subtitle">Simple, useful tools for your everyday digital workflow.</p></div><span className="tools-count">{shown.length} tools available</span></div>
   <div className="filter-row">{["All","Writing","Email","PDF","Image","Developer","SEO","Productivity","Calculators","Security"].map(x=><button key={x} className={`filter-chip ${c===x?"selected":""}`} onClick={()=>setC(x)}>{x}</button>)}</div>
   <div className="tool-grid">{shown.map(t=>{const Icon=t.icon;return <Link className="tool-card" href={`/tools/${t.slug}`} key={t.slug}><div className="tool-icon"><Icon size={22}/></div><h3>{t.name}</h3><p>{t.description}</p><div className="card-bottom">{t.tag} <ArrowUpRight size={14}/></div></Link>})}</div>{shown.length===0&&<div className="empty-state">No tools found. Try another search.</div>}
  </section>
  <section className="container trust-strip"><div><Globe2 size={23}/><b>Made for your workflow</b><span>Useful tools, accessible anywhere.</span></div><div><ShieldCheck size={23}/><b>Privacy conscious</b><span>Browser-based processing where practical.</span></div><div><Zap size={23}/><b>Fast & simple</b><span>Get things done without extra software.</span></div></section>
  <div className="container ad-area"><div className="ad-slot">ADVERTISEMENT · Ad placement</div></div>
 </main>
}
