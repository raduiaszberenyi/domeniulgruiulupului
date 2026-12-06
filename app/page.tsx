
"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const roomImages = [1, 2, 3, 4];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const galleryRef = useRef<HTMLDivElement>(null);

  function closeMenus() {
    setMenuOpen(false);
    setGalleryOpen(false);
  }

  function scrollToTop() {
    closeMenus();

    window.scrollTo({
      top: 0,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",
    });
  }

  useEffect(() => {
    function handleOutsideClick(event: PointerEvent) {
      if (
        galleryRef.current &&
        !galleryRef.current.contains(event.target as Node)
      ) {
        setGalleryOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setGalleryOpen(false);
        setMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  return (
    <main>
      <style>{`

        /* ==========================
           LOGO FIX - PNG TRANSPARENT
        ========================== */

        .fixed-brand {
          position: fixed;
          top: 8px;
          left: max(
            24px,
            calc((100% - 1320px) / 2 + 20px)
          );

          z-index: 1000;

          display: flex;
          align-items: center;
          justify-content: center;

          width: 144px;
          height: 100px;
          padding: 6px;

          background: transparent;
          border: none;
          box-shadow: none;

          text-decoration: none;
          cursor: pointer;
        }

        .fixed-brand-image {
          width: 132px;
          height: 94px;
          object-fit: contain;

          background: transparent;
          border: none;
          box-shadow: none;
          filter: none;

          transform: none;
          animation: none;
        }

        .fixed-brand:hover {
          background: transparent;
          box-shadow: none;
        }

        .fixed-brand:hover .fixed-brand-image {
          transform: none;
          filter: none;
        }

        .fixed-brand:focus-visible {
          outline: 2px solid #FBE5BF;
          outline-offset: 3px;
        }

        /* SPATIU REZERVAT LOGOULUI */

        #acasa .brand-placeholder {
          display: block;
          width: 144px;
          height: 100px;
          pointer-events: none;
        }

        /* HERO PANORAMIC - BLUR SUBTIL */

        #acasa.hero {
          position: relative;
          isolation: isolate;
          display: flex;
          flex-direction: column;
          min-height: 100svh;
          padding-bottom: 0;
          background: #18211c;
        }

        #acasa .hero-background {
          position: absolute;
          inset: 0;
          overflow: hidden;
          z-index: -1;
          pointer-events: none;
        }

        #acasa .hero-background::before {
          content: "";
          position: absolute;
          inset: -3px;

          background-image:
            linear-gradient(
              180deg,
              rgba(17, 24, 20, 0.35) 0%,
              rgba(17, 24, 20, 0.22) 35%,
              rgba(17, 24, 20, 0.28) 65%,
              rgba(17, 24, 20, 0.55) 100%
            ),
            url("/images/exterior/maramures.png");

          background-size: cover;
          background-position: center center;
          background-repeat: no-repeat;

          filter: blur(1px);
        }

        #acasa .topbar {
          position: relative;
          top: auto;
          background: #18211c;
          flex-shrink: 0;
        }

        #acasa .hero-shell {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: min(1320px, calc(100% - 32px));
          padding: 90px 20px;
          text-align: center;
        }

        #acasa .hero-shell::before,
        #acasa .hero-shell::after {
          content: none;
          display: none;
        }

        #acasa .hero-text-top {
          width: 100%;
          max-width: 1200px;
        }

        #acasa .hero-text-bottom {
          padding-top: 30px;
          gap: 30px;
        }

        #acasa .hero-subtitle {
          text-shadow:
            0 2px 6px rgba(0, 0, 0, 0.6),
            0 6px 20px rgba(0, 0, 0, 0.4);
        }

        /* BUTON ORIGINAL */

        #acasa .discover-button {
          background: rgba(24, 33, 28, 0.25);

          backdrop-filter: blur(5px);
          -webkit-backdrop-filter: blur(5px);

          border-width: 1px;
          border-radius: 0;
        }

        #acasa .discover-button:hover {
          background: var(--gold);
          color: var(--forest);
        }

        /* MARAMURES - ROMANIA - BOCICOEL */

        #acasa .eyebrow {
          color: #000000;
          font-size: 24px;
          font-weight: 700;

          text-shadow:
            0 1px 2px rgba(0, 0, 0, 0.22),
            0 3px 6px rgba(0, 0, 0, 0.12);
        }

        #acasa .hero-location {
          display: block;
          margin-top: 12px;
          font-size: 20px;
          font-weight: 700;
          letter-spacing: 5px;
          color: #000000;
          text-transform: uppercase;

          text-shadow:
            0 1px 2px rgba(0, 0, 0, 0.22),
            0 3px 6px rgba(0, 0, 0, 0.12);
        }

        /* CAMERE */

        @media (min-width: 769px) {
          #camere .rooms-grid {
            grid-template-columns: repeat(
              4,
              minmax(0, 1fr)
            );

            gap: 24px;
          }
        }

        #camere .room-name {
          font-family: var(--font-heading), Georgia, serif;
          font-size: 32px;
          font-weight: 500;
          color: #18211c;
          text-align: center;
          margin: 22px 0 0;
          letter-spacing: 0.3px;

          transition: color 0.3s ease;
        }

        #camere .room-card-link {
          display: block;
          width: 100%;
          color: inherit;
          text-decoration: none;
          cursor: pointer;
        }

        #camere .room-image {
          overflow: hidden;
        }

        #camere .room-image img {
          transition: transform 0.6s ease;
        }

        @media (hover: hover) {
          #camere .room-card-link:hover .room-image img {
            transform: scale(1.05);
          }

          #camere .room-card-link:hover .room-name {
            color: #b69a6a;
          }
        }

        #camere .room-card-link:focus-visible {
          outline: 2px solid #b69a6a;
          outline-offset: 6px;
          border-radius: 20px;
        }

        /* MENIU GALERIE */

        .gallery-dropdown {
          position: relative;
        }

        .gallery-trigger {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;

          padding: 0;
          border: 0;
          background: transparent;

          color: rgba(248, 245, 239, 0.92);
          font-family: inherit;
          font-size: 15px;
          cursor: pointer;

          transition: color 0.25s ease;
        }

        .gallery-trigger:hover,
        .gallery-trigger[aria-expanded="true"] {
          color: var(--gold-soft);
        }

        .gallery-chevron {
          width: 7px;
          height: 7px;

          border-right: 1px solid currentColor;
          border-bottom: 1px solid currentColor;

          transform: translateY(-2px) rotate(45deg);
          transition: transform 0.25s ease;
        }

        .gallery-trigger[aria-expanded="true"]
        .gallery-chevron {
          transform: translateY(2px) rotate(225deg);
        }

        .gallery-submenu {
          position: absolute;
          top: calc(100% + 20px);
          left: 50%;
          transform: translateX(-50%);

          width: 195px;
          padding: 8px;

          background: #202a24;
          border: 1px solid rgba(182, 154, 106, 0.35);
          border-radius: 12px;

          box-shadow:
            0 12px 30px rgba(0, 0, 0, 0.25),
            0 4px 10px rgba(0, 0, 0, 0.15);

          z-index: 100;
          animation: dropdownFade 0.2s ease both;
        }

        .gallery-submenu[hidden] {
          display: none;
        }

        .navigation .gallery-submenu a {
          display: flex;
          align-items: center;
          gap: 12px;

          padding: 14px 12px;
          border-radius: 6px;

          font-size: 14px;
          white-space: nowrap;
          text-align: left;
          color: var(--cream);

          transition:
            color 0.25s ease,
            background 0.25s ease;
        }

        .navigation .gallery-submenu a:hover {
          color: var(--gold-soft);
          background: rgba(182, 154, 106, 0.1);
        }

        .navigation .gallery-submenu a::after {
          display: none;
        }

        .gallery-submenu svg {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
          color: var(--gold-soft);
        }

        .gallery-submenu a + a {
          border-top: 1px solid rgba(
            182,
            154,
            106,
            0.12
          );
        }

        @keyframes dropdownFade {
          from {
            opacity: 0;
            margin-top: -6px;
          }

          to {
            opacity: 1;
            margin-top: 0;
          }
        }

        /* CONTACT */

        .contact-layout {
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;

          display: grid;
          grid-template-columns:
            minmax(150px, 1fr)
            minmax(0, 3fr)
            minmax(150px, 1fr);

          align-items: center;
          gap: 30px;
        }

        .footer-navigation {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          padding-left: 12px;
        }

        .footer-navigation-title {
          color: var(--gold-soft);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .footer-navigation-line {
          width: 35px;
          height: 1px;
          background: var(--gold);
          margin: 18px 0 20px;
        }

        .footer-navigation-links {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 15px;
        }

        .footer-navigation-links a {
          position: relative;
          display: inline-block;

          color: rgba(231, 223, 208, 0.85);
          font-size: 14px;
          font-weight: 400;
          letter-spacing: 0.4px;

          transition:
            color 0.25s ease,
            transform 0.25s ease;
        }

        .footer-navigation-links a::after {
          content: "";
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 1px;
          background: var(--gold);
          transition: width 0.25s ease;
        }

        .footer-navigation-links a:hover {
          color: var(--gold-soft);
          transform: translateX(4px);
        }

        .footer-navigation-links a:hover::after {
          width: 100%;
        }

        .contact-main {
          grid-column: 2;
          text-align: center;
        }

        /* TABLETA */

        @media (max-width: 1024px) {
          .fixed-brand {
            left: 24px;
            width: 128px;
            height: 88px;
          }

          .fixed-brand-image {
            width: 116px;
            height: 80px;
          }

          #acasa .brand-placeholder {
            width: 128px;
            height: 88px;
          }

          .gallery-trigger {
            font-size: 14px;
          }

          .contact-layout {
            gap: 20px;
          }

          .footer-navigation {
            padding-left: 0;
          }
        }

        /* MENIU SI CONTACT MOBIL */

        @media (max-width: 860px) {
          .gallery-dropdown {
            width: 100%;
          }

          .gallery-trigger {
            width: 100%;
            min-height: 48px;
            justify-content: space-between;
            padding: 15px 0;
            font-size: 15px;
            text-align: left;

            border-bottom: 1px solid rgba(
              255,
              255,
              255,
              0.08
            );
          }

          .gallery-submenu {
            position: static;
            transform: none;
            width: 100%;

            margin-top: 8px;
            margin-bottom: 8px;
            padding: 4px 10px;

            background: rgba(182,154,106,0.05);
            border: 0;
            border-left: 1px solid var(--gold);
            border-radius: 0 8px 8px 0;

            box-shadow: none;
            animation: none;
          }

          .navigation .gallery-submenu a {
            padding: 15px 12px;
            font-size: 14px;
          }

          .contact-layout {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 45px;
          }

          .contact-main {
            order: 1;
            width: 100%;
          }

          .footer-navigation {
            order: 2;
            width: 100%;
            max-width: 360px;
            padding: 30px 0 0;

            border-top: 1px solid rgba(
              182,
              154,
              106,
              0.2
            );
          }

          .footer-navigation-links {
            display: grid;
            grid-template-columns: repeat(
              2,
              minmax(0, 1fr)
            );

            width: 100%;
            gap: 18px 28px;
          }

          .footer-navigation-links a {
            font-size: 14px;
            justify-self: start;
            padding: 5px 0;
          }

          .footer-navigation-links a:hover {
            transform: none;
          }
        }

        /* TELEFON MOBIL */

        @media (max-width: 768px) {
          .fixed-brand {
            top: 4px;
            left: 16px;
            width: 106px;
            height: 76px;
            padding: 5px;
          }

          .fixed-brand-image {
            width: 96px;
            height: 68px;
          }

          #acasa .brand-placeholder {
            width: 106px;
            height: 76px;
          }

          #acasa.hero {
            min-height: 100svh;
          }

          #acasa .hero-background::before {
            background-position: center center;
          }

          #acasa .hero-shell {
            width: calc(100% - 20px);
            padding: 60px 5px;
          }

          #acasa .hero-text-bottom {
            padding-top: 24px;
            gap: 25px;
          }

          #acasa .hero-name {
            font-size: clamp(1.7rem, 8.5vw, 4rem);
          }

          #acasa .hero-subtitle {
            max-width: 340px;
            padding: 0 10px;
          }

          #camere .room-name {
            font-size: 28px;
            margin-top: 16px;
          }

          #acasa .eyebrow {
            font-size: 18px;
            font-weight: 700;
            letter-spacing: 2.5px;
          }

          #acasa .hero-location {
            font-size: 16px;
            font-weight: 700;
            letter-spacing: 3px;
            margin-top: 9px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .footer-navigation-links a,
          .footer-navigation-links a::after,
          #camere .room-image img,
          #camere .room-name {
            transition: none;
          }

          #camere .room-card-link:hover .room-image img {
            transform: none;
          }
        }

      `}</style>

      {/* LOGO FIX - TRANSPARENT */}

      <a
        href="#acasa"
        className="fixed-brand"
        aria-label="Domeniul Gruiu Lupului - Înapoi sus"
        title="Înapoi sus"
        onClick={(event) => {
          event.preventDefault();
          scrollToTop();
        }}
      >
        <Image
          src="/logo/logo.png"
          alt="Domeniul Gruiu Lupului"
          width={132}
          height={94}
          className="fixed-brand-image"
          priority
        />
      </a>

      {/* HERO */}

      <section className="hero" id="acasa">
        <div
          className="hero-background"
          aria-hidden="true"
        />

        <header className="topbar">
          <span
            className="brand-placeholder"
            aria-hidden="true"
          />

          <nav
            id="navigation"
            className={`navigation ${menuOpen ? "open" : ""}`}
            aria-label="Navigare principală"
          >
            <a href="#despre" onClick={closeMenus}>
              Despre
            </a>

            <a href="#camere" onClick={closeMenus}>
              Camere
            </a>

            <div className="gallery-dropdown" ref={galleryRef}>
              <button
                type="button"
                className="gallery-trigger"
                onClick={() => setGalleryOpen((open) => !open)}
                aria-expanded={galleryOpen}
                aria-controls="gallery-submenu"
              >
                Galerie

                <span
                  className="gallery-chevron"
                  aria-hidden="true"
                />
              </button>

              <div
                id="gallery-submenu"
                className="gallery-submenu"
                hidden={!galleryOpen}
              >
                <Link
                  href="/galerie-foto"
                  onClick={closeMenus}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="3"
                    />

                    <circle cx="8.5" cy="8.5" r="1.5" />

                    <path d="m21 15-5-5L5 21" />
                  </svg>

                  Galerie foto
                </Link>

                <Link
                  href="/galerie-video"
                  onClick={closeMenus}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="4"
                      width="18"
                      height="16"
                      rx="3"
                    />

                    <path d="m10 8 6 4-6 4z" />
                  </svg>

                  Galerie video
                </Link>
              </div>
            </div>

            <a href="#contact" onClick={closeMenus}>
              Contact
            </a>

            <a
              href="#contact"
              className="mobile-booking"
              onClick={closeMenus}
            >
              Rezervă
            </a>
          </nav>

          <a
            href="#contact"
            className="booking-button"
            onClick={closeMenus}
          >
            Rezervă
          </a>

          <button
            type="button"
            className={`menu-toggle ${menuOpen ? "active" : ""}`}
            onClick={() => {
              setMenuOpen(!menuOpen);
              setGalleryOpen(false);
            }}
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

            <span className="hero-location">
              BOCICOEL
            </span>

            <div className="gold-line" />

            <h1>
              <span className="hero-domain">
                Domeniul
              </span>

              <span className="hero-name">
                Gruiu Lupului
              </span>
            </h1>
          </div>

          <div className="hero-text hero-text-bottom">
            <p className="hero-subtitle">
              Acolo unde tradiția întâlnește eleganța.
            </p>

            <a href="#despre" className="discover-button">
              Descoperă experiența
            </a>

            <a
              href="#despre"
              className="scroll-indicator"
              aria-label="Derulează în jos"
            >
              <div className="scroll-line" />
            </a>
          </div>
        </div>
      </section>

      {/* DESPRE DOMENIU */}

      <section className="intro-section" id="despre">
        <span className="section-label">
          O EVADARE DIN COTIDIAN
        </span>

        <div className="gold-line gold-line-dark" />

        <h2>Redescoperă bucuria lucrurilor simple.</h2>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "28px",
            maxWidth: "900px",
            margin: "40px auto 0",
          }}
        >
          <p>
            În Maramureș există încă locuri unde timpul are
            infinită răbdare. Și unde găsești liniște. Un
            anume tip de liniște — liniștea naturală a
            dealurilor, presărată cu tril de păsări și
            foșnet de frunze, în seri care se prelungesc
            mult după ora obișnuită de culcare.
          </p>

          <p>
            Domeniul Gruiul Lupului se află în Bocicoiel,
            în Maramureșul Istoric, într-un colț de lume
            în care nimeni nu se grăbește nicăieri. Nu
            promitem că veți auzi lupi noaptea — deși,
            dacă se întâmplă, ar fi probabil cel mai
            autentic sunet de fundal posibil.
          </p>

          <p>
            În inima domeniului se află o casă cu o
            poveste de peste o sută de ani. Am ales să o
            restaurăm cu grijă și respect pentru ceea ce
            a fost odinioară, cu ajutorul meșterilor
            populari din zonă, oameni care cunosc
            rostul lemnului și duc mai departe
            meșteșugurile moștenite din generație în
            generație. Nu ne-am dorit să îi ștergem
            urmele timpului, ci să le păstrăm farmecul,
            aducând firesc alături de ele confortul
            zilelor noastre. Pentru că unele lucruri
            devin mai frumoase tocmai prin anii pe care
            îi poartă.
          </p>

          <p>
            Ce am vrut, de fapt, să construim aici a fost
            o oază a simplității — un loc în care oamenii
            să poată veni împreună, să coexiste armonios,
            să stea la masă în tihnă, să gătească afară și
            să adoarmă într-o liniște pe care orașele au
            uitat-o de mult.
          </p>

          <p>
            Gruiul Lupului este exact ceea ce ar trebui
            să fie orice loc bun de plecat din oraș:
            multă natură, suficient spațiu și liniștea
            aceea rară în care simți că nu trebuie să
            faci nimic în mod special ca să îți fie bine.
          </p>
        </div>
      </section>

      {/* CAMERE */}

      <section className="preview-section" id="camere">
        <span className="section-label">
          CONFORT ȘI RAFINAMENT
        </span>

        <div className="gold-line gold-line-dark" />

        <h2>Camerele noastre</h2>

        <div className="rooms-grid">
          {roomImages.map((number) => (
            <article className="room-card" key={number}>
              <Link
                href={`/camere/${number}`}
                className="room-card-link"
                aria-label={`Descoperă Camera ${number}`}
              >
                <div className="room-image">
                  <Image
                    src={`/images/camere/camera (${number}).webp`}
                    alt={`Camera ${number} - Domeniul Gruiu Lupului`}
                    fill
                    sizes="(max-width: 768px) 85vw, 25vw"
                  />
                </div>

                <h3 className="room-name">
                  Camera {number}
                </h3>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}

      <section className="contact-section" id="contact">
        <div className="contact-layout">
          <nav
            className="footer-navigation"
            aria-label="Navigare secundară"
          >
            <span className="footer-navigation-title">
              Explorează
            </span>

            <div className="footer-navigation-line" />

            <div className="footer-navigation-links">
              <a href="#despre">Despre</a>

              <a href="#camere">Camere</a>

              <Link href="/galerie-foto">
                Galerie foto
              </Link>

              <Link href="/galerie-video">
                Galerie video
              </Link>

              <a href="#contact">Contact</a>

              <a href="#contact">Rezervă</a>
            </div>
          </nav>

          <div className="contact-main">
            <span className="section-label">
              TE AȘTEPTĂM
            </span>

            <h2>Domeniul Gruiu Lupului</h2>

            <p>Maramureș, România</p>

            <p>
              Informațiile pentru rezervări și contact
              vor fi adăugate aici.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <p>
          © 2026 Domeniul Gruiu Lupului.
          Toate drepturile rezervate.
        </p>
      </footer>
    </main>
  );
}
