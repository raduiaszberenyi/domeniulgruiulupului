"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function PaginaCamerei({
  roomId,
}: {
  roomId: number;
}) {
  const [language, setLanguage] =
    useState<"ro" | "en">("ro");

  const [active, setActive] = useState(0);

  const viewer = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);

  const en = language === "en";

  /* NUMARUL FOTOGRAFIILOR PENTRU FIECARE CAMERA */

  const photoCounts: Record<number, number> = {
    1: 5,
    2: 4,
  };

  const photoCount = photoCounts[roomId];

  const photos = photoCount
    ? Array.from(
        { length: photoCount },
        (_, index) =>
          `/images/camere/camera%20${roomId}/${index + 1}.jpeg`
      )
    : [`/images/camere/camera (${roomId}).webp`];

  const title = `${en ? "Room" : "Camera"} ${roomId}`;

  useEffect(() => {
    if (
      new URLSearchParams(window.location.search)
        .get("lang") === "en"
    ) {
      setLanguage("en");
    }
  }, []);

  function openPhoto(index: number) {
    setActive(index);
    viewer.current?.showModal();
  }

  function move(direction: number) {
    setActive(
      (index) =>
        (index + direction + photos.length) % photos.length
    );
  }

  function photoAlt(index: number) {
    return `${title} — ${
      en ? "photo" : "fotografia"
    } ${index + 1}`;
  }

  return (
    <main className="cg" lang={language}>

      {/* HEADER */}

      <header className="cg-header">
        <div className="cg-header-inner">

          <Link
            href="/#acasa"
            aria-label="Domeniul Gruiu Lupului"
          >
            <Image
              src="/logo/logo.png"
              alt="Domeniul Gruiu Lupului"
              width={110}
              height={85}
              className="cg-logo"
              unoptimized
            />
          </Link>

          <Link href="/#camere" className="cg-back">
            ← {en ? "Back to rooms" : "Înapoi la camere"}
          </Link>

          <div
            className="cg-languages"
            aria-label={en ? "Language" : "Limbă"}
          >
            <button
              type="button"
              aria-pressed={en}
              onClick={() => setLanguage("en")}
            >
              EN
            </button>

            <span aria-hidden="true">/</span>

            <button
              type="button"
              aria-pressed={!en}
              onClick={() => setLanguage("ro")}
            >
              RO
            </button>
          </div>
        </div>
      </header>

      {/* GALERIE CAMERA */}

      <section
        className="cg-shell"
        aria-labelledby="cg-title"
      >
        <div className="cg-heading">
          <p>DOMENIUL GRUIU LUPULUI</p>

          <h1 id="cg-title">{title}</h1>

          <div className="cg-line" />
        </div>

        <div
          className={`cg-grid${
            photos.length === 1
              ? " cg-single"
              : photos.length === 4
              ? " cg-four"
              : ""
          }`}
        >
          {photos.map((src, index) => (
            <button
              key={src}
              type="button"
              className={
                index === 0
                  ? "cg-photo cg-main-photo"
                  : "cg-photo"
              }
              onClick={() => openPhoto(index)}
              aria-label={`${
                en ? "View" : "Vezi"
              } ${photoAlt(index)}`}
            >
              <Image
                src={src}
                alt={photoAlt(index)}
                fill
                unoptimized
                sizes={
                  index === 0
                    ? "(max-width: 700px) 100vw, 60vw"
                    : "(max-width: 700px) 50vw, 25vw"
                }
                className="cg-cover"
              />

              {photos.length > 1 &&
                index === photos.length - 1 && (
                  <span className="cg-count">
                    {en
                      ? `View all ${photos.length} photos`
                      : `Vezi toate cele ${photos.length} fotografii`}
                  </span>
                )}
            </button>
          ))}
        </div>

        {/* BUTOANE */}

        <div className="cg-actions">
          <Link
            href="/#camere"
            className="cg-secondary"
          >
            {en ? "Other rooms" : "Celelalte camere"}
          </Link>

          <Link
            href="/#contact"
            className="cg-primary"
          >
            {en
              ? "Contact for booking"
              : "Contact pentru rezervare"}
          </Link>
        </div>
      </section>

      {/* GALERIE PE TOT ECRANUL */}

      <dialog
        ref={viewer}
        className="cg-viewer"
        aria-label={en ? "Photo gallery" : "Galerie foto"}
        onClose={() => {
          touchX.current = null;
        }}
        onKeyDown={(event) => {
          if (photos.length < 2) return;

          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          }

          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          }
        }}
      >

        <div className="cg-viewer-head">
          <span>{title}</span>

          <span aria-live="polite">
            {active + 1} / {photos.length}
          </span>

          <button
            type="button"
            className="cg-circle"
            onClick={() => viewer.current?.close()}
            aria-label={en ? "Close" : "Închide"}
          >
            ×
          </button>
        </div>

        <div className="cg-viewer-body">

          {photos.length > 1 && (
            <button
              type="button"
              className="cg-circle cg-arrow"
              onClick={() => move(-1)}
              aria-label={
                en
                  ? "Previous photo"
                  : "Fotografia anterioară"
              }
            >
              ‹
            </button>
          )}

          <div
            className="cg-large"
            onTouchStart={(event) => {
              touchX.current =
                event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              const start = touchX.current;

              const end =
                event.changedTouches[0]?.clientX;

              touchX.current = null;

              if (
                start !== null &&
                end !== undefined &&
                Math.abs(end - start) > 40
              ) {
                move(end < start ? 1 : -1);
              }
            }}
            onTouchCancel={() => {
              touchX.current = null;
            }}
          >
            <Image
              src={photos[active]}
              alt={photoAlt(active)}
              fill
              unoptimized
              sizes="100vw"
              className="cg-full"
            />
          </div>

          {photos.length > 1 && (
            <button
              type="button"
              className="cg-circle cg-arrow"
              onClick={() => move(1)}
              aria-label={
                en
                  ? "Next photo"
                  : "Fotografia următoare"
              }
            >
              ›
            </button>
          )}

        </div>

        {/* MINIATURI */}

        {photos.length > 1 && (
          <div className="cg-thumbs">
            {photos.map((src, index) => (
              <button
                type="button"
                key={src}
                aria-label={photoAlt(index)}
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  unoptimized
                  sizes="90px"
                />
              </button>
            ))}
          </div>
        )}

      </dialog>

      <footer className="cg-footer">
        © 2026 Domeniul Gruiu Lupului
      </footer>

      <style>{`

        .cg {
          min-height: 100svh;
          background: #f8f5ef;
          color: #18211c;
        }

        .cg * {
          box-sizing: border-box;
        }

        .cg a {
          text-decoration: none;
        }

        /* HEADER */

        .cg-header {
          background: #18211c;
          color: #e7dfd0;
          border-bottom: 1px solid #b69a6a;
        }

        .cg-header-inner {
          width: min(1200px, 92%);
          min-height: 105px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
        }

        .cg-logo {
          width: 110px;
          height: 85px;
          object-fit: contain;
          filter: drop-shadow(0 3px 4px rgba(0,0,0,.4));
        }

        .cg-back {
          color: #e7dfd0;
          font-size: 15px;
        }

        .cg-languages {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #b69a6a;
        }

        .cg-languages button {
          border: 0;
          background: transparent;
          color: #c1b6a2;
          cursor: pointer;
          padding: 9px 5px;
          font: inherit;
        }

        .cg-languages button[aria-pressed=true] {
          color: #fbe5bf;
          font-weight: 700;
        }

        /* TITLU */

        .cg-shell {
          width: min(1200px, 92%);
          margin: 0 auto;
          padding: 52px 0 64px;
        }

        .cg-heading {
          text-align: center;
          margin: 0 0 32px;
        }

        .cg-heading p {
          letter-spacing: 3px;
          font-size: 12px;
          color: #80663c;
          margin: 0 0 12px;
        }

        .cg-heading h1 {
          font-family: var(--font-heading), Georgia, serif;
          font-size: clamp(38px, 5vw, 64px);
          font-weight: 500;
          line-height: 1.15;
          margin: 0;
          color: #18211c;
        }

        .cg-line {
          width: 60px;
          height: 1px;
          background: #b69a6a;
          margin: 22px auto 0;
        }

        /* GALERIE */

        .cg-grid {
          display: grid;

          grid-template-columns:
            minmax(0, 2fr)
            repeat(2, minmax(0, 1fr));

          grid-template-rows:
            repeat(2, minmax(0, 1fr));

          height: clamp(340px, 43vw, 550px);
          gap: 10px;
          padding: 4px;

          border: 2px solid #b69a6a;
          border-radius: 14px;

          box-shadow:
            0 5px 20px rgba(24,33,28,.15);
        }

        .cg .cg-photo {
          position: relative;
          display: block;
          width: 100%;
          height: 100%;
          padding: 0;
          border: 0;
          border-radius: 7px;
          overflow: hidden;
          background: #e7dfd0;
          cursor: zoom-in;
        }

        .cg .cg-main-photo {
          grid-row: span 2;
        }

        /* GALERIE CU PATRU FOTOGRAFII */

        @media(min-width: 701px) {
          .cg-four .cg-photo:nth-child(2) {
            grid-column: span 2;
          }
        }

        .cg .cg-cover {
          object-fit: cover;
          object-position: center;
          transition: transform .35s ease;
        }

        @media (hover: hover) {
          .cg-photo:hover .cg-cover {
            transform: scale(1.035);
          }
        }

        .cg-count {
          position: absolute;
          bottom: 10px;
          right: 10px;
          max-width: calc(100% - 20px);

          padding: 10px 12px;
          border: 1px solid #b69a6a;
          border-radius: 5px;

          background: rgba(24,33,28,.9);
          color: #e7dfd0;
          font-size: 12px;
          line-height: 1.4;
        }

        .cg .cg-single {
          display: block;
          max-width: 960px;
          margin: auto;
          height: clamp(280px, 48vw, 560px);
        }

        /* BUTOANE */

        .cg-actions {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin: 32px 0 0;
        }

        .cg-primary,
        .cg-secondary {
          padding: 14px 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #18211c;
          border-radius: 5px;
          font-size: 14px;
          min-height: 48px;
        }

        .cg-primary {
          background: #18211c;
          color: #e7dfd0;
        }

        .cg-secondary {
          color: #18211c;
          background: transparent;
        }

        .cg button:focus-visible,
        .cg a:focus-visible {
          outline: 2px solid #b69a6a;
          outline-offset: 3px;
        }

        /* FOTOGRAFII PE TOT ECRANUL */

        .cg-viewer {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100dvh;
          max-width: none;
          max-height: none;
          margin: 0;
          padding: 16px;
          border: 0;
          background: #111713;
          color: #e7dfd0;
          overflow: hidden;
        }

        .cg-viewer[open] {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .cg-viewer::backdrop {
          background: #111713;
        }

        .cg-viewer-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 44px;
          font-size: 15px;
        }

        .cg .cg-circle {
          display: grid;
          place-items: center;
          flex-shrink: 0;
          width: 44px;
          height: 44px;
          padding: 0;
          border: 1px solid #b69a6a;
          border-radius: 50%;
          background: #18211c;
          color: #e7dfd0;
          font-size: 32px;
          line-height: 1;
          cursor: pointer;
        }

        .cg-viewer-body {
          display: flex;
          align-items: center;
          justify-content: center;
          flex: 1;
          min-height: 0;
          gap: 12px;
        }

        .cg-large {
          position: relative;
          flex: 1;
          height: 100%;
          min-width: 0;
          touch-action: pan-y;
        }

        .cg .cg-full {
          object-fit: contain;
        }

        .cg-thumbs {
          display: flex;
          gap: 8px;
          justify-content: center;
          flex-shrink: 0;
        }

        .cg-thumbs button {
          position: relative;
          width: min(16vw, 80px);
          height: clamp(44px, 7vw, 64px);

          padding: 0;
          border: 2px solid transparent;
          border-radius: 5px;
          overflow: hidden;
          background: #18211c;
          opacity: .65;
          cursor: pointer;
        }

        .cg-thumbs button[aria-pressed=true] {
          border-color: #b69a6a;
          opacity: 1;
        }

        .cg-thumbs img {
          object-fit: cover;
        }

        /* FOOTER */

        .cg-footer {
          text-align: center;
          background: #18211c;
          color: #e7dfd0;
          padding: 24px 12px;
          font-size: 13px;
        }

        /* TELEFON MOBIL */

        @media (max-width: 700px) {

          .cg-header-inner {
            min-height: 88px;
            gap: 10px;
          }

          .cg-logo {
            width: 77px;
            height: 66px;
          }

          .cg-back {
            font-size: 12px;
          }

          .cg-languages button {
            font-size: 12px;
            padding: 8px 2px;
          }

          .cg-shell {
            padding: 36px 0 48px;
          }

          .cg-grid {
            height: auto;
            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            grid-template-rows: auto;
            gap: 7px;
          }

          .cg .cg-photo {
            height: auto;
            aspect-ratio: 1.2;
          }

          .cg .cg-main-photo {
            grid-column: span 2;
            grid-row: auto;
            aspect-ratio: 4/3;
          }

          .cg-four .cg-photo:last-child {
            grid-column: span 2;
            aspect-ratio: 4/3;
          }

          .cg .cg-single {
            height: auto;
          }

          .cg-count {
            font-size: 10px;
            padding: 6px;
            right: 5px;
            bottom: 5px;
            max-width: calc(100% - 10px);
          }

          .cg-actions {
            flex-direction: column;
          }

          .cg-viewer {
            padding: 10px;
          }

          .cg-viewer-body {
            gap: 4px;
          }

          .cg .cg-arrow {
            width: 34px;
            height: 40px;
            font-size: 28px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cg .cg-cover {
            transition: none;
          }
        }

      `}</style>
    </main>
  );
}