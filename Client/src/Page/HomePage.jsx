import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import "../Style/HomePage.css";
import "./HomePageV2.css";
import heroVideo from "../assets/video/Video_Highlight.mp4";
import logo from "../assets/img/LogoEILTP.png";
import p1 from "../assets/img/1.png";
import p2 from "../assets/img/2.png";
import p3 from "../assets/img/3.png";
import p4 from "../assets/img/4.png";
import p5 from "../assets/img/5.png";
import p6 from "../assets/img/6.png";
import p7 from "../assets/img/7.png";

const partners = [
  ["Kementerian Lingkungan Hidup", p6, "https://www.kemenlh.go.id/"],
  ["Kementerian PPN/Bappenas", p2, "https://www.bappenas.go.id/"],
  ["Kementerian Perindustrian", p3, "https://kemenperin.go.id/"],
  ["Kementerian Agraria dan Tata Ruang/BPN", p4, "https://www.atrbpn.go.id/"],
  ["National Taipei University", p5, "https://www.ntpu.edu.tw/"],
  ["National Taiwan Normal University", p1, "https://en.ntnu.edu.tw/"],
  ["Young Urbanists of Southeast Asia", p7, "https://yusea.org/"],
];

export default function HomePage() {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.play().catch(() => {});
    }
  }, []);
  const toggleVideo = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };
  return (
    <div className="slv2">
      <header className="slv2-header">
        <nav className="slv2-wrap slv2-nav" aria-label="Main navigation">
          <Link to="/" className="slv2-brand"><img src={logo} alt="" />SpatialLens</Link>
          <div className="slv2-links">
            <Link to="/map">Map Panel</Link>
            <Link to="/about">About</Link>
            <a href="#partners">Partners</a>
            <Link to="/contact">Contact</Link>
            <Link to="/admin" className="slv2-admin">Admin</Link>
          </div>
        </nav>
      </header>
      <main>
        <section className="slv2-hero" aria-labelledby="slv2-title">
          <video ref={video} src={heroVideo} muted loop playsInline preload="metadata" aria-hidden="true"
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
          <div className="slv2-shade" />
          <div className="slv2-wrap slv2-hero-copy">
            <p className="slv2-eyebrow">Environment Initiatives Lab</p>
            <h1 id="slv2-title">SpatialLens</h1>
            <p className="slv2-intro">Explore and understand spatial data.</p>
            <p className="slv2-detail">Access interactive maps, data layers, attributes and metadata in one place.</p>
            <Link to="/map" className="slv2-cta">Explore Map <ArrowRight size={19} /></Link>
          </div>
          <button className="slv2-video-control" onClick={toggleVideo} aria-label={playing ? "Pause background video" : "Play background video"}>
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
        </section>
        <section className="slv2-wrap slv2-about" id="about">
          <div><h2>Environment Initiatives Lab</h2><p>Geospatial consulting, research and training for informed decisions.</p></div>
          <Link className="slv2-text-link" to="/about">About EIL <ArrowRight size={16} /></Link>
        </section>
        <section className="slv2-wrap slv2-partners" id="partners" aria-labelledby="slv2-partners-title">
          <h2 id="slv2-partners-title">Our partners</h2>
          <div className="slv2-partner-grid">
            {partners.map(([name, image, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="slv2-partner" aria-label={name + " — official website (opens in a new tab)"}>
                <img src={image} alt="" loading="lazy" />
                <span>{name} <ArrowUpRight size={12} aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer className="slv2-wrap slv2-footer">
        <span>© {new Date().getFullYear()} Environment Initiatives Lab</span>
        <Link to="/contact">Contact</Link>
        <a href="mailto:environmentinitiativeslab@gmail.com">Email</a>
      </footer>
    </div>
  );
}
