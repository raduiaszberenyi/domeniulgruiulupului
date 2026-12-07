
"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const roomImages = [1, 2, 3, 4];

type Language = "ro" | "en";
type Dropdown = "gallery" | "attractions" | null;

const translations = {
  ro: {
    about: "Despre",
    rooms: "Camere",
    gallery: "Galerie",
    photoGallery: "Galerie foto",
    videoGallery: "Galerie video",
    attractions: "Atracții",
    bike: "Bike",
    hiking: "Drumeții",
    nearby: "Atracții apropiate",
    attractionsLabel: "DESCOPERĂ MARAMUREȘUL",
    attractionsTitle: "Atracții turistice",
    offers: "Oferte",
    contact: "Contact",
    book: "Rezervă",
    location: "MARAMUREȘ · ROMÂNIA",
    subtitle: "Acolo unde tradiția întâlnește eleganța.",
    discover: "Descoperă experiența",
    introLabel: "O EVADARE DIN COTIDIAN",
    introTitle: "Redescoperă bucuria lucrurilor simple.",

    paragraphs: [
      "În Maramureș există încă locuri unde timpul are infinită răbdare. Și unde găsești liniște. Un anume tip de liniște — liniștea naturală a dealurilor, presărată cu tril de păsări și foșnet de frunze, în seri care se prelungesc mult după ora obișnuită de culcare.",

      "Domeniul Gruiul Lupului se află în Bocicoiel, în Maramureșul Istoric, într-un colț de lume în care nimeni nu se grăbește nicăieri. Nu promitem că veți auzi lupi noaptea — deși, dacă se întâmplă, ar fi probabil cel mai autentic sunet de fundal posibil.",

      "În inima domeniului se află o casă cu o poveste de peste o sută de ani. Am ales să o restaurăm cu grijă și respect pentru ceea ce a fost odinioară, cu ajutorul meșterilor populari din zonă, oameni care cunosc rostul lemnului și duc mai departe meșteșugurile moștenite din generație în generație. Nu ne-am dorit să îi ștergem urmele timpului, ci să le păstrăm farmecul, aducând firesc alături de ele confortul zilelor noastre. Pentru că unele lucruri devin mai frumoase tocmai prin anii pe care îi poartă.",

      "Ce am vrut, de fapt, să construim aici a fost o oază a simplității — un loc în care oamenii să poată veni împreună, să coexiste armonios, să stea la masă în tihnă, să gătească afară și să adoarmă într-o liniște pe care orașele au uitat-o de mult.",

      "Gruiul Lupului este exact ceea ce ar trebui să fie orice loc bun de plecat din oraș: multă natură, suficient spațiu și liniștea aceea rară în care simți că nu trebuie să faci nimic în mod special ca să îți fie bine.",
    ],

    roomsLabel: "CONFORT ȘI RAFINAMENT",
    roomsTitle: "Camerele noastre",
    room: "Camera",
    explore: "Explorează",
    welcome: "TE AȘTEPTĂM",
    country: "Maramureș, România",
    contactInfo:
      "Informațiile pentru rezervări și contact vor fi adăugate aici.",
    rights: "Toate drepturile rezervate.",
    backTop: "Înapoi sus",
    scrollDown: "Derulează în jos",
    openMenu: "Deschide meniul",
    closeMenu: "Închide meniul",
    mainNavigation: "Navigare principală",
    secondaryNavigation: "Navigare secundară",
    language: "Selectează limba",
  },

  en: {
    about: "About",
    rooms: "Rooms",
    gallery: "Gallery",
    photoGallery: "Photo gallery",
    videoGallery: "Video gallery",
    attractions: "Attractions",
    bike: "Cycling",
    hiking: "Hiking",
    nearby: "Nearby attractions",
    attractionsLabel: "DISCOVER MARAMUREȘ",
    attractionsTitle: "Tourist attractions",
    offers: "Offers",
    contact: "Contact",
    book: "Book now",
    location: "MARAMUREȘ · ROMANIA",
    subtitle: "Where tradition meets elegance.",
    discover: "Discover the experience",
    introLabel: "AN ESCAPE FROM EVERYDAY LIFE",
    introTitle: "Rediscover the joy of simple things.",

    paragraphs: [
      "In Maramureș, there are still places where time has infinite patience. Places where you can find peace. A particular kind of peace — the natural tranquillity of the hills, accompanied by birdsong and rustling leaves, on evenings that linger long beyond your usual bedtime.",

      "Domeniul Gruiul Lupului is nestled in Bocicoiel, in historic Maramureș, in a corner of the world where nobody is in a hurry. We cannot promise that you will hear wolves at night — although, if you do, it might just be the most authentic soundtrack imaginable.",

      "At the heart of the estate stands a house with a story spanning more than a hundred years. We chose to restore it with care and respect for its past, with the help of local craftsmen who understand the nature of wood and carry forward traditions passed down through generations. Rather than erase the traces of time, we wanted to preserve their charm while naturally introducing the comforts of modern life. Because some things become more beautiful with the passing of time.",

      "What we truly wanted to create here was an oasis of simplicity — a place where people could come together, live in harmony, enjoy unhurried meals, cook outdoors and fall asleep in a silence that cities have long forgotten.",

      "Gruiul Lupului is everything a good escape from the city should be: abundant nature, plenty of space and that rare sense of peace in which you realise that you do not need to do anything special to feel good.",
    ],

    roomsLabel: "COMFORT AND REFINEMENT",
    roomsTitle: "Our rooms",
    room: "Room",
    explore: "Explore",
    welcome: "WE LOOK FORWARD TO WELCOMING YOU",
    country: "Maramureș, Romania",
    contactInfo:
      "Booking and contact information will be added here.",
    rights: "All rights reserved.",
    backTop: "Back to top",
    scrollDown: "Scroll down",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNavigation: "Main navigation",
    secondaryNavigation: "Secondary navigation",
    language: "Select language",
  },
};

/* PICTOGRAME ATRACTII */

function BikeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="5" cy="17" r="4" />
      <circle cx="19" cy="17" r="4" />
      <path d="M5 17l5-9 5 9H5" />
      <path d="M10 8h6l3 9" />
      <path d="M14 4h3l2 5" />
      <path d="M8 8h4" />
    </svg>
  );
}

function HikingIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 20L10 6l5 8 3-5 4 11H2z" />
      <path d="M7 11l3 3 3-3" />
    </svg>
  );
}

function NearbyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdown, setDropdown] =
    useState<Dropdown>(null);
  const [language, setLanguage] =
    useState<Language>("ro");

  const galleryRef = useRef<HTMLDivElement>(null);
  const attractionsRef = useRef<HTMLDivElement>(null);

  const t = translations[language];

  function changeLanguage(newLanguage: Language) {
    setLanguage(newLanguage);
  }

  function toggleDropdown(name: Dropdown) {
    setDropdown((current) =>
      current === name ? null : name
    );
  }

  useEffect(() => {
    document.documentElement.lang = language;

    return () => {
      document.documentElement.lang = "ro";
    };
  }, [language]);

  function closeMenus() {
    setMenuOpen(false);
    setDropdown(null);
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
      const target = event.target as Node;

      const insideGallery =
        galleryRef.current?.contains(target);

      const insideAttractions =
        attractionsRef.current?.contains(target);

      if (!insideGallery && !insideAttractions) {
        setDropdown(null);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDropdown(null);
        setMenuOpen(false);
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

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
    <main lang={language}>
      <style>{`

        /* LOGO FIX - EFECT 3D */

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

          filter:
            drop-shadow(0 -0.5px 0 rgba(255,244,215,0.65))
            drop-shadow(0.7px 0.8px 0 rgba(125,94,49,0.90))
            drop-shadow(0.5px 0.8px 0 rgba(82,59,28,0.70))
            drop-shadow(1px 2px 2px rgba(0,0,0,0.35))
            drop-shadow(0 3px 4px rgba(0,0,0,0.20));

          transform: none;
          animation: none;
        }

        .fixed-brand:hover {
          background: transparent;
          box-shadow: none;
        }

        .fixed-brand:hover .fixed-brand-image {
          transform: none;
        }

        .fixed-brand:focus-visible {
          outline: 2px solid #FBE5BF;
          outline-offset: 3px;
        }

        #acasa .brand-placeholder {
          display: block;
          width: 144px;
          height: 100px;
          pointer-events: none;
        }

        /* SELECTOR LIMBA */

        #acasa .header-actions {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          justify-self: end;
          gap: 20px;
        }

        #acasa .language-switcher {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          flex-shrink: 0;
          background: transparent;
          white-space: nowrap;
        }

        #acasa .language-icon {
          display: block;
          width: 19px;
          height: 19px;
          margin-right: 3px;
          color: #d4c4a6;
          flex-shrink: 0;
        }

        #acasa .language-button {
          appearance: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 36px;
          padding: 4px 2px;
          border: none;
          background: transparent;
          box-shadow: none;
          font-family: inherit;
          font-size: 13px;
          font-weight: 400;
          letter-spacing: 0.6px;
          color: rgba(231,223,208,0.65);
          cursor: pointer;
          transition: color 0.25s ease;
        }

        #acasa .language-button[aria-pressed="true"] {
          color: #FBE5BF;
          font-weight: 700;
        }

        #acasa .language-button:hover {
          color: #FBE5BF;
        }

        #acasa .language-button:focus-visible {
          outline: 1px solid #FBE5BF;
          outline-offset: 3px;
        }

        #acasa .language-separator {
          color: #b69a6a;
          font-size: 13px;
          user-select: none;
        }

        #acasa .header-actions .booking-button {
          flex-shrink: 0;
          white-space: nowrap;
        }

        /* HERO PANORAMIC */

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
              rgba(17,24,20,0.35) 0%,
              rgba(17,24,20,0.22) 35%,
              rgba(17,24,20,0.28) 65%,
              rgba(17,24,20,0.55) 100%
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
            0 2px 6px rgba(0,0,0,0.6),
            0 6px 20px rgba(0,0,0,0.4);
        }

        /* BUTON DESCOPERA EXPERIENTA
           CONTUR INGR0SAT LA 2 PX */

        #acasa .discover-button {
          background: rgba(24,33,28,0.25);
          backdrop-filter: blur(5px);
          -webkit-backdrop-filter: blur(5px);

          border-width: 2px;
          border-radius: 0;
        }

        #acasa .discover-button:hover {
          background: var(--gold);
          color: var(--forest);
        }

        /* LOCALIZARE */

        #acasa .eyebrow {
          color: #000000;
          font-size: 24px;
          font-weight: 700;
          text-shadow:
            0 1px 2px rgba(0,0,0,0.22),
            0 3px 6px rgba(0,0,0,0.12);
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
            0 1px 2px rgba(0,0,0,0.22),
            0 3px 6px rgba(0,0,0,0.12);
        }

        /* CAMERE */

        @media (min-width: 769px) {
          #camere .rooms-grid {
            grid-template-columns: repeat(
              4,
              minmax(0,1fr)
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

        /* MENIURI DROPDOWN */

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
          color: rgba(248,245,239,0.92);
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
          border: 1px solid rgba(182,154,106,0.35);
          border-radius: 12px;

          box-shadow:
            0 12px 30px rgba(0,0,0,0.25),
            0 4px 10px rgba(0,0,0,0.15);

          z-index: 100;
          animation: dropdownFade 0.2s ease both;
        }

        .attractions-submenu {
          width: 220px;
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
          background: rgba(182,154,106,0.1);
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
          border-top: 1px solid rgba(182,154,106,0.12);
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

        /* SECTIUNEA ATRACTII */

        #atractii {
          background: #f8f5ef;
          padding: 100px 24px;
          text-align: center;
          scroll-margin-top: 30px;
        }

        .attractions-grid {
          display: grid;
          grid-template-columns: repeat(3,minmax(0,1fr));
          gap: 24px;
          width: 100%;
          max-width: 1200px;
          margin: 50px auto 0;
        }

        .attraction-category {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 200px;
          padding: 35px 20px;
          background: transparent;
          border: 1px solid rgba(182,154,106,0.35);
          border-radius: 16px;
          scroll-margin-top: 120px;
        }

        .attraction-category svg {
          width: 46px;
          height: 46px;
          color: #b69a6a;
          margin-bottom: 22px;
        }

        .attraction-category h3 {
          font-family: var(--font-heading), Georgia, serif;
          font-size: 28px;
          font-weight: 500;
          color: #18211c;
          margin: 0;
        }

        /* OFERTE - DOAR IN MENIU */

        .navigation a[aria-disabled="true"],
        .footer-navigation-links a[aria-disabled="true"] {
          cursor: default;
        }

        .navigation a[aria-disabled="true"]::after,
        .footer-navigation-links a[aria-disabled="true"]::after {
          display: none;
        }

        .footer-navigation-links a[aria-disabled="true"]:hover {
          color: rgba(231,223,208,0.85);
          transform: none;
        }

        /* CONTACT */

        .contact-layout {
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
          display: grid;
          grid-template-columns:
            minmax(150px,1fr)
            minmax(0,3fr)
            minmax(150px,1fr);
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
          color: rgba(231,223,208,0.85);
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

        /* SPATIERE HEADER */

        @media (min-width: 861px) {
          #acasa .navigation {
            gap: clamp(12px, 1.65vw, 26px);
          }

          #acasa .navigation > a,
          #acasa .gallery-trigger {
            white-space: nowrap;
          }
        }

        @media (min-width: 861px) and (max-width: 1200px) {
          #acasa .navigation {
            gap: 14px;
          }

          #acasa .navigation > a,
          #acasa .gallery-trigger {
            font-size: 14px;
          }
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

          #acasa .header-actions {
            gap: 12px;
          }

          #acasa .language-switcher {
            gap: 4px;
          }

          #acasa .language-button {
            font-size: 12px;
          }

          #acasa .language-icon {
            width: 17px;
            height: 17px;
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

        /* MENIU MOBIL */

        @media (max-width: 860px) {
          #acasa .topbar {
            display: grid;
            grid-template-columns: 1fr auto auto;
            align-items: center;
            gap: 12px;
          }

          #acasa .brand-placeholder {
            grid-column: 1;
            grid-row: 1;
          }

          #acasa .header-actions {
            grid-column: 2;
            grid-row: 1;
            gap: 0;
          }

          #acasa .header-actions .booking-button {
            display: none;
          }

          #acasa .menu-toggle {
            grid-column: 3;
            grid-row: 1;
            justify-self: end;
          }

          #acasa .language-button {
            min-height: 44px;
          }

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
            border-bottom: 1px solid rgba(255,255,255,0.08);
          }

          .gallery-submenu,
          .attractions-submenu {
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
            border-top: 1px solid rgba(182,154,106,0.2);
          }

          .footer-navigation-links {
            display: grid;
            grid-template-columns: repeat(2,minmax(0,1fr));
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
            font-size: clamp(1.7rem,8.5vw,4rem);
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

          #atractii {
            padding: 70px 20px;
          }

          .attractions-grid {
            grid-template-columns: 1fr;
            max-width: 420px;
            gap: 18px;
            margin-top: 35px;
          }

          .attraction-category {
            min-height: 170px;
          }

          .attraction-category h3 {
            font-size: 26px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          #acasa .language-button,
          .footer-navigation-links a,
          .footer-navigation-links a::after,
          #camere .room-image img,
          #camere .room-name {
            transition: none;
          }

          .gallery-submenu {
            animation: none;
          }

          #camere .room-card-link:hover .room-image img {
            transform: none;
          }
        }

      `}</style>

      {/* LOGO FIX - EFECT 3D */}

      <a
        href="#acasa"
        className="fixed-brand"
        aria-label={`Domeniul Gruiu Lupului - ${t.backTop}`}
        title={t.backTop}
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

          {/* MENIU PRINCIPAL */}

          <nav
            id="navigation"
            className={`navigation ${menuOpen ? "open" : ""}`}
            aria-label={t.mainNavigation}
          >
            <a href="#despre" onClick={closeMenus}>
              {t.about}
            </a>

            <a href="#camere" onClick={closeMenus}>
              {t.rooms}
            </a>

            {/* DROPDOWN GALERIE */}

            <div
              className="gallery-dropdown"
              ref={galleryRef}
            >
              <button
                type="button"
                className="gallery-trigger"
                onClick={() => toggleDropdown("gallery")}
                aria-expanded={dropdown === "gallery"}
                aria-controls="gallery-submenu"
              >
                {t.gallery}

                <span
                  className="gallery-chevron"
                  aria-hidden="true"
                />
              </button>

              <div
                id="gallery-submenu"
                className="gallery-submenu"
                hidden={dropdown !== "gallery"}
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

                  {t.photoGallery}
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

                  {t.videoGallery}
                </Link>
              </div>
            </div>

            {/* DROPDOWN ATRACTII */}

            <div
              className="gallery-dropdown"
              ref={attractionsRef}
            >
              <button
                type="button"
                className="gallery-trigger"
                onClick={() =>
                  toggleDropdown("attractions")
                }
                aria-expanded={
                  dropdown === "attractions"
                }
                aria-controls="attractions-submenu"
              >
                {t.attractions}

                <span
                  className="gallery-chevron"
                  aria-hidden="true"
                />
              </button>

              <div
                id="attractions-submenu"
                className="gallery-submenu attractions-submenu"
                hidden={dropdown !== "attractions"}
              >
                <a
                  href="#bike"
                  onClick={closeMenus}
                >
                  <BikeIcon />
                  {t.bike}
                </a>

                <a
                  href="#drumetii"
                  onClick={closeMenus}
                >
                  <HikingIcon />
                  {t.hiking}
                </a>

                <a
                  href="#atractii-apropiate"
                  onClick={closeMenus}
                >
                  <NearbyIcon />
                  {t.nearby}
                </a>
              </div>
            </div>

            {/* OFERTE - PAGINA VIITOARE */}

            <a role="link" aria-disabled="true">
              {t.offers}
            </a>

            {/* CONTACT */}

            <a href="#contact" onClick={closeMenus}>
              {t.contact}
            </a>

            <a
              href="#contact"
              className="mobile-booking"
              onClick={closeMenus}
            >
              {t.book}
            </a>
          </nav>

          {/* SELECTOR EN / RO */}

          <div className="header-actions">
            <div
              className="language-switcher"
              role="group"
              aria-label={t.language}
            >
              <svg
                className="language-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />

                <path d="M2 12h20" />

                <ellipse
                  cx="12"
                  cy="12"
                  rx="4.5"
                  ry="10"
                />
              </svg>

              <button
                type="button"
                className="language-button"
                onClick={() => changeLanguage("en")}
                aria-pressed={language === "en"}
                aria-label="English"
                lang="en"
              >
                EN
              </button>

              <span
                className="language-separator"
                aria-hidden="true"
              >
                /
              </span>

              <button
                type="button"
                className="language-button"
                onClick={() => changeLanguage("ro")}
                aria-pressed={language === "ro"}
                aria-label="Română"
                lang="ro"
              >
                RO
              </button>
            </div>

            <a
              href="#contact"
              className="booking-button"
              onClick={closeMenus}
            >
              {t.book}
            </a>
          </div>

          {/* MENIU TELEFON */}

          <button
            type="button"
            className={`menu-toggle ${menuOpen ? "active" : ""}`}
            onClick={() => {
              setMenuOpen(!menuOpen);
              setDropdown(null);
            }}
            aria-label={
              menuOpen ? t.closeMenu : t.openMenu
            }
            aria-expanded={menuOpen}
            aria-controls="navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </header>

        {/* TITLU PRINCIPAL */}

        <div className="hero-shell">
          <div className="hero-text hero-text-top">
            <span className="eyebrow">
              {t.location}
            </span>

            <span className="hero-location">
              BOCICOEL
            </span>

            <div className="gold-line" />

            <h1 lang="ro" translate="no">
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
              {t.subtitle}
            </p>

            <a
              href="#despre"
              className="discover-button"
            >
              {t.discover}
            </a>

            <a
              href="#despre"
              className="scroll-indicator"
              aria-label={t.scrollDown}
            >
              <div className="scroll-line" />
            </a>
          </div>
        </div>
      </section>

      {/* DESPRE DOMENIU */}

      <section className="intro-section" id="despre">
        <span className="section-label">
          {t.introLabel}
        </span>

        <div className="gold-line gold-line-dark" />

        <h2>{t.introTitle}</h2>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "28px",
            maxWidth: "900px",
            margin: "40px auto 0",
          }}
        >
          {t.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* CAMERE */}

      <section className="preview-section" id="camere">
        <span className="section-label">
          {t.roomsLabel}
        </span>

        <div className="gold-line gold-line-dark" />

        <h2>{t.roomsTitle}</h2>

        <div className="rooms-grid">
          {roomImages.map((number) => (
            <article
              className="room-card"
              key={number}
            >
              <Link
                href={`/camere/${number}`}
                className="room-card-link"
                aria-label={`${t.room} ${number}`}
              >
                <div className="room-image">
                  <Image
                    src={`/images/camere/camera (${number}).webp`}
                    alt={`${t.room} ${number} - Domeniul Gruiu Lupului`}
                    fill
                    sizes="(max-width: 768px) 85vw, 25vw"
                  />
                </div>

                <h3 className="room-name">
                  {t.room} {number}
                </h3>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* SECTIUNEA ATRACTII */}

      <section
        className="intro-section"
        id="atractii"
      >
        <span className="section-label">
          {t.attractionsLabel}
        </span>

        <div className="gold-line gold-line-dark" />

        <h2>{t.attractionsTitle}</h2>

        <div className="attractions-grid">
          <article
            className="attraction-category"
            id="bike"
          >
            <BikeIcon />

            <h3>{t.bike}</h3>
          </article>

          <article
            className="attraction-category"
            id="drumetii"
          >
            <HikingIcon />

            <h3>{t.hiking}</h3>
          </article>

          <article
            className="attraction-category"
            id="atractii-apropiate"
          >
            <NearbyIcon />

            <h3>{t.nearby}</h3>
          </article>
        </div>
      </section>

      {/* CONTACT */}

      <section className="contact-section" id="contact">
        <div className="contact-layout">
          <nav
            className="footer-navigation"
            aria-label={t.secondaryNavigation}
          >
            <span className="footer-navigation-title">
              {t.explore}
            </span>

            <div className="footer-navigation-line" />

            <div className="footer-navigation-links">
              <a href="#despre">
                {t.about}
              </a>

              <a href="#camere">
                {t.rooms}
              </a>

              <Link href="/galerie-foto">
                {t.photoGallery}
              </Link>

              <Link href="/galerie-video">
                {t.videoGallery}
              </Link>

              <a href="#atractii">
                {t.attractions}
              </a>

              <a role="link" aria-disabled="true">
                {t.offers}
              </a>

              <a href="#contact">
                {t.contact}
              </a>

              <a href="#contact">
                {t.book}
              </a>
            </div>
          </nav>

          <div className="contact-main">
            <span className="section-label">
              {t.welcome}
            </span>

            <h2 lang="ro" translate="no">
              Domeniul Gruiu Lupului
            </h2>

            <p>{t.country}</p>

            <p>{t.contactInfo}</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <p>
          © 2026{" "}
          <span lang="ro" translate="no">
            Domeniul Gruiu Lupului
          </span>
          . {t.rights}
        </p>
      </footer>
    </main>
  );
}
