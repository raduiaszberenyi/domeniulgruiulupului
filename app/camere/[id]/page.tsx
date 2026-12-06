
"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

/* FOTOGRAFII DEMONSTRATIVE */

const rooms: Record<
  string,
  {
    name: string;
    images: number[];
  }
> = {
  "1": {
    name: "Camera 1",
    images: [1, 2, 5],
  },

  "2": {
    name: "Camera 2",
    images: [2, 4, 6],
  },

  "3": {
    name: "Camera 3",
    images: [3, 5, 7],
  },

  "4": {
    name: "Camera 4",
    images: [4, 6, 7],
  },
};

export default function RoomPage() {
  const params = useParams<{ id: string }>();
  const room = rooms[params.id];

  const [activeImage, setActiveImage] =
    useState<number | null>(null);

  const imageCount = room?.images.length ?? 0;

  function nextImage() {
    if (!imageCount) return;

    setActiveImage((current) =>
      current === null
        ? null
        : (current + 1) % imageCount
    );
  }

  function previousImage() {
    if (!imageCount) return;

    setActiveImage((current) =>
      current === null
        ? null
        : (current - 1 + imageCount) % imageCount
    );
  }

  useEffect(() => {
    setActiveImage(null);
  }, [params.id]);

  useEffect(() => {
    if (activeImage === null || !imageCount) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveImage(null);
      }

      if (event.key === "ArrowRight") {
        setActiveImage((current) =>
          current === null
            ? null
            : (current + 1) % imageCount
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveImage((current) =>
          current === null
            ? null
            : (current - 1 + imageCount) % imageCount
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeImage, imageCount]);

  if (!room) {
    return (
      <main
        style={{
          padding: "100px 20px",
          textAlign: "center",
          minHeight: "100vh",
        }}
      >
        <h1>Camera nu a fost găsită.</h1>

        <Link href="/#camere">
          ← Înapoi la camere
        </Link>
      </main>
    );
  }

  return (
    <main className="room-page">
      <style>{`

        .room-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: #f8f5ef;
          color: #18211c;
        }

        /* BARA SUPERIOARA */

        .room-header {
          background: #18211c;
          width: 100%;
        }

        .room-header-inner {
          width: min(1320px, calc(100% - 48px));
          min-height: 100px;
          margin: 0 auto;

          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .room-header-logo {
          width: 110px;
          height: 76px;
          object-fit: contain;
        }

        .room-header-back {
          color: #e7dfd0;
          font-size: 14px;
          letter-spacing: 0.5px;
          text-decoration: none;
          transition: color 0.25s ease;
        }

        .room-header-back:hover {
          color: #b69a6a;
        }

        /* CONTINUT */

        .room-content {
          flex: 1;
          width: min(1280px, calc(100% - 64px));
          margin: 0 auto;
          padding: 80px 0 100px;
          text-align: center;
        }

        .room-eyebrow {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 4px;
          color: #9c8050;
          text-transform: uppercase;
        }

        .room-gold-line {
          width: 65px;
          height: 1px;
          background: #b69a6a;
          margin: 24px auto;
        }

        .room-title {
          font-family: var(--font-heading), Georgia, serif;
          font-size: clamp(48px, 6vw, 80px);
          line-height: 1.15;
          font-weight: 500;
          margin: 0 0 20px;
          color: #18211c;
        }

        .room-description {
          font-size: 16px;
          line-height: 1.8;
          color: #66675e;
          max-width: 650px;
          margin: 0 auto 55px;
        }

        /* GALERIE */

        .room-photo-grid {
          display: grid;
          grid-template-columns: repeat(
            3,
            minmax(0, 1fr)
          );
          gap: 24px;
        }

        .room-photo {
          position: relative;
          display: block;
          width: 100%;
          aspect-ratio: 4 / 5;

          border: 0;
          border-radius: 20px;
          padding: 0;
          overflow: hidden;

          cursor: zoom-in;
          background: #e7dfd0;

          box-shadow:
            0 12px 35px rgba(24, 33, 28, 0.09);
        }

        .room-photo img {
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .room-photo:focus-visible {
          outline: 2px solid #b69a6a;
          outline-offset: 5px;
        }

        .room-photo-zoom {
          position: absolute;
          bottom: 18px;
          right: 18px;

          width: 42px;
          height: 42px;
          border-radius: 50%;

          display: flex;
          align-items: center;
          justify-content: center;

          background: rgba(24, 33, 28, 0.55);
          backdrop-filter: blur(5px);
          color: #ffffff;

          transition: background 0.3s ease;
        }

        @media (hover: hover) {
          .room-photo:hover img {
            transform: scale(1.05);
          }

          .room-photo:hover .room-photo-zoom {
            background: #18211c;
          }
        }

        /* BUTOANE */

        .room-actions {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 55px;
        }

        .room-action-button {
          display: inline-flex;
          justify-content: center;
          align-items: center;

          min-height: 50px;
          padding: 14px 28px;

          border: 1px solid #b69a6a;
          border-radius: 6px;

          color: #18211c;
          font-size: 14px;
          text-decoration: none;

          transition:
            background 0.25s ease,
            color 0.25s ease;
        }

        .room-action-button:hover {
          background: #18211c;
          color: #e7dfd0;
        }

        .room-action-primary {
          background: #18211c;
          color: #e7dfd0;
          border-color: #18211c;
        }

        .room-action-primary:hover {
          background: #b69a6a;
          color: #18211c;
          border-color: #b69a6a;
        }

        /* CELELALTE CAMERE */

        .other-rooms {
          margin-top: 80px;
          padding-top: 35px;
          border-top: 1px solid rgba(182,154,106,0.3);
        }

        .other-rooms-title {
          margin-bottom: 25px;
          color: #66675e;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .other-rooms-links {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 15px;
        }

        .other-rooms-links a {
          padding: 12px 22px;
          border: 1px solid rgba(182,154,106,0.5);
          border-radius: 6px;
          text-decoration: none;
          color: #18211c;
          font-family: var(--font-heading), Georgia, serif;
          font-size: 20px;
          transition: background 0.25s ease;
        }

        .other-rooms-links a:hover {
          background: #e7dfd0;
        }

        /* LIGHTBOX - POZA PE TOT ECRANUL */

        .room-lightbox {
          position: fixed;
          inset: 0;
          z-index: 9999;

          display: flex;
          align-items: center;
          justify-content: center;

          background: rgba(10, 15, 12, 0.96);
          padding: 70px 80px;
        }

        .room-lightbox-image {
          position: relative;
          width: 100%;
          height: 100%;
          max-width: 1400px;
        }

        .room-lightbox-image img {
          object-fit: contain;
        }

        .room-lightbox-button {
          position: absolute;
          z-index: 2;

          display: flex;
          align-items: center;
          justify-content: center;

          width: 48px;
          height: 48px;

          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 50%;

          background: rgba(255,255,255,0.08);
          color: #ffffff;

          font-size: 26px;
          cursor: pointer;

          transition: background 0.25s ease;
        }

        .room-lightbox-button:hover {
          background: rgba(255,255,255,0.2);
        }

        .room-lightbox-close {
          top: 24px;
          right: 24px;
        }

        .room-lightbox-prev {
          left: 20px;
          top: 50%;
          transform: translateY(-50%);
        }

        .room-lightbox-next {
          right: 20px;
          top: 50%;
          transform: translateY(-50%);
        }

        .room-lightbox-counter {
          position: absolute;
          bottom: 25px;
          left: 50%;
          transform: translateX(-50%);
          color: #ffffff;
          font-size: 13px;
          letter-spacing: 3px;
        }

        /* FOOTER */

        .room-footer {
          background: #18211c;
          color: #e7dfd0;
          padding: 30px 20px;
          text-align: center;
          font-size: 12px;
          line-height: 1.7;
        }

        /* TABLETA */

        @media (max-width: 1024px) {
          .room-photo-grid {
            grid-template-columns: repeat(
              2,
              minmax(0, 1fr)
            );
            gap: 20px;
          }
        }

        /* TELEFON */

        @media (max-width: 600px) {
          .room-header-inner {
            width: calc(100% - 32px);
            min-height: 80px;
          }

          .room-header-logo {
            width: 90px;
            height: 62px;
          }

          .room-header-back {
            font-size: 12px;
          }

          .room-content {
            width: calc(100% - 36px);
            padding: 55px 0 65px;
          }

          .room-eyebrow {
            font-size: 9px;
            letter-spacing: 2.5px;
          }

          .room-description {
            font-size: 15px;
            margin-bottom: 35px;
          }

          .room-photo-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .room-photo {
            border-radius: 16px;
          }

          .room-actions {
            flex-direction: column;
            margin-top: 35px;
          }

          .room-action-button {
            width: 100%;
            max-width: 320px;
          }

          .other-rooms {
            margin-top: 50px;
          }

          .other-rooms-links {
            gap: 8px;
          }

          .other-rooms-links a {
            padding: 10px 12px;
            font-size: 17px;
          }

          .room-lightbox {
            padding: 70px 12px;
          }

          .room-lightbox-button {
            width: 40px;
            height: 40px;
          }

          .room-lightbox-prev {
            left: 8px;
          }

          .room-lightbox-next {
            right: 8px;
          }

          .room-lightbox-close {
            top: 16px;
            right: 16px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .room-photo img {
            transition: none;
          }

          .room-photo:hover img {
            transform: none;
          }
        }

      `}</style>

      {/* HEADER */}

      <header className="room-header">
        <div className="room-header-inner">
          <Link href="/" aria-label="Pagina principală">
            <Image
              src="/logo/logo.png"
              alt="Domeniul Gruiu Lupului"
              width={110}
              height={76}
              className="room-header-logo"
            />
          </Link>

          <Link
            href="/#camere"
            className="room-header-back"
          >
            ← Înapoi la camere
          </Link>
        </div>
      </header>

      {/* GALERIA CAMEREI */}

      <section className="room-content">
        <span className="room-eyebrow">
          DOMENIUL GRUIU LUPULUI
        </span>

        <div className="room-gold-line" />

        <h1 className="room-title">
          {room.name}
        </h1>

        <p className="room-description">
          Un refugiu de liniște și confort, unde
          simplitatea și farmecul Maramureșului
          se întâlnesc firesc.
        </p>

        <div className="room-photo-grid">
          {room.images.map((image, index) => (
            <button
              type="button"
              className="room-photo"
              key={`${image}-${index}`}
              onClick={() => setActiveImage(index)}
              aria-label={`Mărește fotografia ${index + 1}`}
            >
              <Image
                src={`/images/camere/camera (${image}).webp`}
                alt={`${room.name} - Fotografie ${index + 1}`}
                fill
                sizes="(max-width: 600px) 95vw, (max-width: 1024px) 50vw, 33vw"
              />

              <span
                className="room-photo-zoom"
                aria-hidden="true"
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <circle cx="10.5" cy="10.5" r="6.5" />
                  <path d="m16 16 5 5" />
                  <path d="M7.5 10.5h6" />
                  <path d="M10.5 7.5v6" />
                </svg>
              </span>
            </button>
          ))}
        </div>

        {/* BUTOANE */}

        <div className="room-actions">
          <Link
            href="/#camere"
            className="room-action-button"
          >
            ← Înapoi la camere
          </Link>

          <Link
            href="/#contact"
            className="room-action-button room-action-primary"
          >
            Rezervă
          </Link>
        </div>

        {/* NAVIGARE CATRE ALTE CAMERE */}

        <div className="other-rooms">
          <p className="other-rooms-title">
            Descoperă și celelalte camere
          </p>

          <div className="other-rooms-links">
            {Object.entries(rooms)
              .filter(([id]) => id !== params.id)
              .map(([id, otherRoom]) => (
                <Link
                  key={id}
                  href={`/camere/${id}`}
                >
                  {otherRoom.name}
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}

      {activeImage !== null &&
        room.images[activeImage] !== undefined && (
          <div
            className="room-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Galerie foto ${room.name}`}
            onClick={() => setActiveImage(null)}
          >
            <div
              className="room-lightbox-image"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={`/images/camere/camera (${room.images[activeImage]}).webp`}
                alt={`${room.name} - Fotografie ${activeImage + 1}`}
                fill
                sizes="100vw"
                priority
              />
            </div>

            <button
              type="button"
              className="room-lightbox-button room-lightbox-close"
              onClick={() => setActiveImage(null)}
              aria-label="Închide fotografia"
              autoFocus
            >
              ×
            </button>

            <button
              type="button"
              className="room-lightbox-button room-lightbox-prev"
              onClick={(event) => {
                event.stopPropagation();
                previousImage();
              }}
              aria-label="Fotografia anterioară"
            >
              ‹
            </button>

            <button
              type="button"
              className="room-lightbox-button room-lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                nextImage();
              }}
              aria-label="Fotografia următoare"
            >
              ›
            </button>

            <span className="room-lightbox-counter">
              {activeImage + 1} / {room.images.length}
            </span>
          </div>
        )}

      {/* FOOTER */}

      <footer className="room-footer">
        © 2026 Domeniul Gruiu Lupului.
        Toate drepturile rezervate.
      </footer>
    </main>
  );
}
