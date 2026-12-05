
"use client";

import { useState } from "react";
import Image from "next/image";

const navigation = [
  { label: "Despre", href: "#despre" },
  { label: "Camere", href: "#camere" },
  { label: "Galerie", href: "#galerie" },
  { label: "Contact", href: "#contact" },
];

const roomImages = [1, 2, 3];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(true);

  function toggleVideo() {
    const video = document.getElementById(
      "hero-video"
    ) as HTMLVideoElement | null;

    if (!video) return;

    if (video.paused) {
      video.play().catch(() => setVideoPlaying(false));
    } else {
      video.pause();
    }
  }

  return (
    <main>
      <section className="hero" id="acasa">
        <header className="topbar">
          <a
            href="#acasa"
            className="brand"
            aria-label="Domeniul Gruiu Lupului"
          >
            <Image
              src="/logo/logo.png"
              alt="Domeniul Gruiu Lupului"
              width={80}
              height={80}
              className="brand-logo"
            />
          </a>

          <nav
            id="navigation"
            className={`navigation ${menuOpen ? "open" : ""}`}
            aria-label="Navigare principală"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}

            <a
              href="#contact"
              className="mobile-booking"
              onClick={() => setMenuOpen(false)}
            >
              Rezervă
            </a>
          </nav>

          <a href="#contact" className="booking-button">
            Rezervă
          </a>

          <button
            type="button"
            className={`menu-toggle ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen ? "Închide meniul" : "Deschide meniul"
            }
            aria-expanded={menuOpen}
            aria-controls="navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </header>

        <div className="hero-shell">
          <div className="hero-text hero-text-top">
            <span className="eyebrow">
              MARAMUREȘ · ROMÂNIA
            </span>

            <div className="gold-line" />

            <h1>
              <span className="hero-domain">Domeniul</span>
              <span className="hero-name">Gruiu Lupului</span>
            </h1>
          </div>

          <div className="hero-portrait">
            <video
              id="hero-video"
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/images/exterior/exterior (14).webp"
              onPlay={() => setVideoPlaying(true)}
              onPause={() => setVideoPlaying(false)}
            >
              <source
                src="/videos/2.mp4"
                type="video/mp4"
              />
            </video>

            <div className="hero-portrait-overlay" />

            <button
              type="button"
              className="video-control"
              onClick={toggleVideo}
              aria-label={
                videoPlaying
                  ? "Pauză videoclip"
                  : "Redă videoclip"
              }
            >
              {videoPlaying ? "Ⅱ" : "▶"}
            </button>
          </div>

          <div className="hero-text hero-text-bottom">
            <p className="hero-subtitle">
              Acolo unde natura întâlnește eleganța.
            </p>

            <a href="#despre" className="discover-button">
              Descoperă experiența
            </a>

            <a
              href="#despre"
              className="scroll-indicator"
              aria-label="Derulează în jos"
            >
              <span>DESCOPERĂ</span>
              <div className="scroll-line" />
            </a>
          </div>
        </div>
      </section>

      <section className="intro-section" id="despre">
        <span className="section-label">
          O EVADARE DIN COTIDIAN
        </span>

        <div className="gold-line gold-line-dark" />

        <h2>
          Redescoperă bucuria lucrurilor simple.
        </h2>

        <p>
          În inima Maramureșului, Domeniul Gruiu Lupului
          îmbină liniștea naturii, farmecul autentic al
          locului și confortul contemporan, într-un cadru
          gândit pentru relaxare, intimitate și experiențe
          memorabile.
        </p>
      </section>

      <section className="preview-section" id="camere">
        <span className="section-label">
          CONFORT ȘI RAFINAMENT
        </span>

        <div className="gold-line gold-line-dark" />

        <h2>Camerele noastre</h2>

        <div className="rooms-grid">
          {roomImages.map((number) => (
            <div className="room-card" key={number}>
              <div className="room-image">
                <Image
                  src={`/images/camere/camera (${number}).webp`}
                  alt={`Domeniul Gruiu Lupului - fotografie cameră ${number}`}
                  fill
                  sizes="(max-width: 768px) 85vw, 33vw"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="gallery-section" id="galerie">
        <span className="section-label">
          CADRE CARE SPUN O POVESTE
        </span>

        <div className="gold-line gold-line-dark" />

        <h2>Galerie</h2>

        <p className="section-text">
          Vom completa această secțiune cu cele mai
          frumoase imagini ale proprietății,
          împrejurimilor și atmosferei de la Domeniul
          Gruiu Lupului.
        </p>
      </section>

      <section className="contact-section" id="contact">
        <span className="section-label">
          TE AȘTEPTĂM
        </span>

        <h2>Domeniul Gruiu Lupului</h2>

        <p>Maramureș, România</p>

        <p>
          Informațiile pentru rezervări și contact
          vor fi adăugate aici.
        </p>
      </section>

      <footer className="footer">
        <p>
          © 2026 Domeniul Gruiu Lupului.
          Toate drepturile rezervate.
        </p>
      </footer>
    </main>
  );
}
