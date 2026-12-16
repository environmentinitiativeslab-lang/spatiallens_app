import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { updates, categories, formatDate } from "../updates/content";
import "./HomePageV2.css";
import "./Updates.css";
import logo from "../assets/img/LogoEILTP.png";

function UpdateList({items}) {
  return items.length ? <div className="slu-list">{items.map(item => (
    <Link key={item.slug} to={"/updates/"+item.slug} className="slu-row">
      <div><p className="slu-meta">{item.category} · <time dateTime={item.date}>{formatDate(item.date)}</time></p>
        <h3>{item.title}</h3><p className="slu-summary">{item.summary}</p></div>
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  ))}</div> : <p className="slu-summary">No updates in this category yet.</p>;
}
export function LatestUpdates() {
  return <section className="slv2-wrap slu-latest" aria-labelledby="latest-updates">
    <div className="slu-heading"><h2 id="latest-updates">Latest updates</h2><Link className="slv2-text-link" to="/updates">View all <ArrowRight size={16}/></Link></div>
    <UpdateList items={updates.slice(0,3)}/>
  </section>;
}
function Shell({children}) {
  return <div className="slv2"><header className="slv2-header"><nav className="slv2-wrap slv2-nav" aria-label="Main navigation">
    <Link to="/" className="slv2-brand"><img src={logo} alt=""/>SpatialLens</Link>
    <div className="slv2-links"><Link to="/map">Map Panel</Link><Link to="/about">About</Link><Link to="/#partners">Partners</Link><Link to="/updates">Updates</Link><Link to="/contact">Contact</Link><Link to="/admin" className="slv2-admin">Admin</Link></div>
  </nav></header><main className="slv2-wrap slu-page">{children}</main>
  <footer className="slv2-wrap slv2-footer"><span>© {new Date().getFullYear()} Environment Initiatives Lab</span><Link to="/contact">Contact</Link></footer></div>;
}
export default function Updates() {
  const [category,setCategory] = useState("All");
  return <Shell><Link to="/" className="slv2-text-link"><ArrowLeft size={16}/> Home</Link><h1>Updates</h1><p className="slu-summary">Research, datasets, announcements and platform developments from EIL.</p>
    <div className="slu-filters" aria-label="Filter updates">{["All",...categories].map(c=><button type="button" key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div>
    <UpdateList items={updates.filter(u=>category==="All" || u.category===category)}/></Shell>;
}
export function UpdateArticle() {
  const {slug} = useParams();
  const item = updates.find(u=>u.slug===slug);
  return <Shell><Link to="/updates" className="slv2-text-link"><ArrowLeft size={16}/> All updates</Link>
    {item ? <article className="slu-article"><p className="slu-meta">{item.category} · <time dateTime={item.date}>{formatDate(item.date)}</time></p><h1>{item.title}</h1><p className="slu-lead">{item.summary}</p>
      {item.body.split(/\n\s*\n/).map((paragraph,i)=> <p key={i}>{paragraph}</p>)}
    </article> : <><h1>Update not found</h1><p>This article is not available.</p></>}
  </Shell>;
}
