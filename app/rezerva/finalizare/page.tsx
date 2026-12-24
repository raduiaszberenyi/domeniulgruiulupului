"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import MetodePlata from "./MetodePlata";

type Lang = "ro" | "en";

type Stay = {
  start: number;
  end: number;
  adults: number;
  children: number;
  mode: "rooms" | "estate";
  rooms: number[];
};

const DAY = 86400000;
const ROOM_PRICE = 350;
const ESTATE_PRICE = 1250;
const ROOM_CAPACITY = 2;
const MAX_GUESTS = 8;

function getToday() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Bucharest",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(new Date());

  const get = (key: string) =>
    Number(parts.find(p => p.type === key)?.value);

  return Date.UTC(
    get("year"),
    get("month") - 1,
    get("day")
  ) / DAY;
}

function readStay(params: URLSearchParams): Stay | null {
  const start = Number(params.get("start"));
  const end = Number(params.get("end"));
  const adults = Number(params.get("adults"));
  const children = Number(params.get("children"));
  const mode = params.get("mode");

  const rawRooms = params.get("rooms") || "";

  const rooms = [
    ...new Set(
      rawRooms.split(",").filter(Boolean).map(Number)
    )
  ].sort();

  const today = getToday();

  if (
    ![start, end, adults, children].every(Number.isSafeInteger)
  ) return null;

  if (
    start < today ||
    end <= start ||
    end - start > 365 ||
    end > today + 430
  ) return null;

  if (
    adults < 1 ||
    children < 0 ||
    adults + children > MAX_GUESTS
  ) return null;

  if (mode !== "rooms" && mode !== "estate")
    return null;

  if (rooms.some(r => ![1, 2, 3, 4].includes(r)))
    return null;

  if (
    mode === "rooms" &&
    (
      rooms.length === 0 ||
      rooms.length * ROOM_CAPACITY < adults + children
    )
  ) return null;

  if (
    [today + 8, today + 9, today + 21].some(
      n => n >= start && n < end
    )
  ) return null;

  return {
    start,
    end,
    adults,
    children,
    mode,
    rooms
  };
}

const labels = {
  ro: {
    title: "Finalizează rezervarea",
    back: "Înapoi la sejur",
    home: "Pagina principală",
    loading: "Se încarcă sejurul…",

    invalid:
      "Nu avem o selecție validă pentru acest sejur. Alege din nou perioada și cazarea.",

    demo:
      "Versiune demonstrativă. Folosește date fictive. Nu se transmit date, nu se efectuează rezervări și nu se încasează bani.",

    details: "Datele tale",
    name: "Nume și prenume",
    email: "Adresă de e-mail",
    phone: "Telefon",
    notes: "Solicitări speciale (opțional)",
    notesPlaceholder: "De exemplu, ora estimată a sosirii",
    invoice: "Doresc factură pe persoană juridică",
    company: "Denumirea firmei",
    tax: "CUI / CIF",
    address: "Adresă de facturare",

    terms:
      "Am înțeles că aceasta este o simulare, nu o rezervare reală.",

    summary: "Sejurul tău",
    arrival: "Check-in",
    departure: "Check-out",
    adults: "Adulți",
    children: "Copii",
    room: "Camera",
    estate: "Întregul domeniu",
    accommodation: "Cazare",
    nightly: "Tarif pe noapte",
    nights: "Număr de nopți",
    guarantee: "Garanție rambursabilă",

    guaranteeNote:
      "Suma garanției va fi stabilită ulterior; nu este inclusă în total.",

    total: "Total estimat",
    next: "Continuă către plată",
    step1: "Sejur",
    step2: "Date personale",
    step3: "Plată",
    paymentTitle: "Plată — simulare",

    paymentText:
      "Datele formularului au fost completate. Plata online nu este încă activă. Nu introduce date de card.",

    edit: "Înapoi la datele tale",
  },

  en: {
    title: "Complete your booking",
    back: "Back to your stay",
    home: "Home",
    loading: "Loading your stay…",

    invalid:
      "There is no valid stay selection. Please choose your dates and accommodation again.",

    demo:
      "Demo version. Use fictional details. No data is submitted, no reservation is made and no money is collected.",

    details: "Your details",
    name: "Full name",
    email: "Email address",
    phone: "Phone",
    notes: "Special requests (optional)",
    notesPlaceholder: "For example, estimated arrival time",
    invoice: "Request a business invoice",
    company: "Company name",
    tax: "Tax identification number",
    address: "Billing address",

    terms:
      "I understand this is a demonstration, not an actual reservation.",

    summary: "Your stay",
    arrival: "Check-in",
    departure: "Check-out",
    adults: "Adults",
    children: "Children",
    room: "Room",
    estate: "Entire estate",
    accommodation: "Accommodation",
    nightly: "Nightly rate",
    nights: "Number of nights",
    guarantee: "Refundable security deposit",

    guaranteeNote:
      "The deposit amount will be set later; it is not included in the total.",

    total: "Estimated total",
    next: "Continue to payment",
    step1: "Stay",
    step2: "Your details",
    step3: "Payment",
    paymentTitle: "Payment — demo",

    paymentText:
      "The form has been completed. Online payments are not active yet. Do not enter card details.",

    edit: "Back to your details",
  },
};

export default function CheckoutPage() {
  const [language, setLanguage] = useState<Lang>("ro");
  const [stay, setStay] = useState<Stay | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [invoice, setInvoice] = useState(false);
  const [payment, setPayment] = useState(false);

  const t = labels[language];

  useEffect(() => {
    const params = new URLSearchParams(
      window.location.search
    );

    if (params.get("lang") === "en") {
      setLanguage("en");
    }

    setStay(readStay(params));
    setLoaded(true);
  }, []);

  const locale =
    language === "ro" ? "ro-RO" : "en-GB";

  const price = (value: number) =>
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency: "RON",
      maximumFractionDigits: 0,
    }).format(value);

  const date = (n: number) =>
    new Date(n * DAY).toLocaleDateString(locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });

  const nights = stay ? stay.end - stay.start : 0;

  const rate = stay
    ? stay.mode === "estate"
      ? ESTATE_PRICE
      : stay.rooms.length * ROOM_PRICE
    : 0;

  const backParams = new URLSearchParams({
    lang: language
  });

  if (stay) {
    Object.entries({
      restore: "1",
      start: String(stay.start),
      end: String(stay.end),
      adults: String(stay.adults),
      children: String(stay.children),
      mode: stay.mode,
      rooms: stay.rooms.join(","),
    }).forEach(([key, value]) => {
      backParams.set(key, value);
    });
  }

  const backHref = "/rezerva?" + backParams.toString();

  return (
    <main className="cf" lang={language}>

      {/* HEADER */}

      <header className="cf-header">
        <Link href="/" aria-label={t.home}>
          <Image
            src="/logo/logo.png"
            alt="Domeniul Gruiu Lupului"
            width={108}
            height={72}
            className="cf-logo"
          />
        </Link>

        <Link href={backHref}>
          {t.back}
        </Link>

        <div className="cf-lang">
          <button
            type="button"
            aria-pressed={language === "ro"}
            onClick={() => setLanguage("ro")}
          >
            RO
          </button>

          <span>/</span>

          <button
            type="button"
            aria-pressed={language === "en"}
            onClick={() => setLanguage("en")}
          >
            EN
          </button>
        </div>
      </header>

      <div className="cf-shell">

        {/* TITLU */}

        <div className="cf-heading">
          <p>DOMENIUL GRUIU LUPULUI</p>

          <h1>
            {payment ? t.paymentTitle : t.title}
          </h1>

          <div className="cf-gold-line" />
        </div>

        {/* ETAPELE REZERVARII */}

        <div className="cf-steps">
          {[t.step1, t.step2, t.step3].map((step, i) => (
            <div
              key={i}
              className={
                "cf-step " +
                (i === (payment ? 2 : 1)
                  ? "cf-current"
                  : "")
              }
            >
              <span>
                {i === 0 || (payment && i === 1)
                  ? "✓"
                  : i + 1}
              </span>

              {step}
            </div>
          ))}
        </div>

        <p className="cf-demo">{t.demo}</p>

        {!loaded ? (
          <p>{t.loading}</p>
        ) : !stay ? (
          <section className="cf-card cf-invalid">
            <p>{t.invalid}</p>

            <Link href={backHref} className="cf-button">
              {t.back}
            </Link>
          </section>
        ) : (
          <div className="cf-layout">

            {/* COLOANA STANGA */}

            <div>
              <form
                id="cf-form"
                className="cf-card"
                hidden={payment}
                onSubmit={event => {
                  event.preventDefault();
                  setPayment(true);

                  window.scrollTo({
                    top: 0,
                    behavior: "auto"
                  });
                }}
              >
                <h2>{t.details}</h2>

                <label className="cf-field">
                  {t.name} *

                  <input
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={120}
                  />
                </label>

                <div className="cf-fields">
                  <label className="cf-field">
                    {t.email} *

                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      maxLength={180}
                    />
                  </label>

                  <label className="cf-field">
                    {t.phone} *

                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      required
                      maxLength={40}
                    />
                  </label>
                </div>

                <label className="cf-field">
                  {t.notes}

                  <textarea
                    name="notes"
                    rows={4}
                    maxLength={1000}
                    placeholder={t.notesPlaceholder}
                  />
                </label>

                {/* FACTURARE */}

                <label className="cf-check">
                  <input
                    type="checkbox"
                    checked={invoice}
                    onChange={event =>
                      setInvoice(event.target.checked)
                    }
                  />

                  <span>{t.invoice}</span>
                </label>

                {invoice && (
                  <div className="cf-invoice">
                    <label className="cf-field">
                      {t.company} *

                      <input
                        name="company"
                        required
                        maxLength={150}
                      />
                    </label>

                    <label className="cf-field">
                      {t.tax} *

                      <input
                        name="tax"
                        required
                        maxLength={50}
                      />
                    </label>

                    <label className="cf-field">
                      {t.address} *

                      <input
                        name="address"
                        required
                        maxLength={250}
                      />
                    </label>
                  </div>
                )}

                <label className="cf-check cf-terms">
                  <input
                    type="checkbox"
                    required
                  />

                  <span>{t.terms}</span>
                </label>
              </form>

              {/* ETAPA PLATA */}

              {payment && (
  <MetodePlata
    amount={rate * nights}
    language={language}
    onBack={() => setPayment(false)}
  />
)}
            </div>

            {/* REZUMATUL SEJURULUI */}

            <aside className="cf-card cf-summary">
              <h2>{t.summary}</h2>

              <Image
                src="/images/exterior/maramures.png"
                alt="Maramureș"
                width={480}
                height={220}
                className="cf-photo"
              />

              <div className="cf-line">
                <span>{t.arrival}</span>
                <strong>{date(stay.start)}</strong>
              </div>

              <div className="cf-line">
                <span>{t.departure}</span>
                <strong>{date(stay.end)}</strong>
              </div>

              <div className="cf-line">
                <span>{t.adults}</span>
                <strong>{stay.adults}</strong>
              </div>

              <div className="cf-line">
                <span>{t.children}</span>
                <strong>{stay.children}</strong>
              </div>

              <div className="cf-line">
                <span>{t.accommodation}</span>

                <strong>
                  {stay.mode === "estate"
                    ? t.estate
                    : stay.rooms
                        .map(id => t.room + " " + id)
                        .join(", ")}
                </strong>
              </div>

              <div className="cf-rule" />

              <div className="cf-line">
                <span>{t.nightly}</span>
                <strong>{price(rate)}</strong>
              </div>

              <div className="cf-line">
                <span>{t.nights}</span>
                <strong>{nights}</strong>
              </div>

              {/* GARANTIE */}

              <div className="cf-guarantee">
                <strong>{t.guarantee}</strong>
                <p>{t.guaranteeNote}</p>
              </div>

              <div className="cf-rule" />

              <div className="cf-line cf-total">
                <span>{t.total}</span>

                <strong>
                  {price(rate * nights)}
                </strong>
              </div>

              {!payment && (
                <button
                  className="cf-button"
                  type="submit"
                  form="cf-form"
                >
                  {t.next}
                </button>
              )}
            </aside>
          </div>
        )}
      </div>

      <footer className="cf-footer">
        Domeniul Gruiu Lupului · Bocicoiel, Maramureș
      </footer>

      <style>{`
        .cf,
        .cf * {
          box-sizing: border-box;
        }

        .cf {
          min-height: 100svh;
          background: #f8f5ef;
          color: #18211c;
          font: 15px/1.5 Arial, sans-serif;
        }

        .cf h1,
        .cf h2 {
          margin: 0;
          font: 500 27px/1.2 var(--font-heading), Georgia, serif;
          color: #18211c;
        }

        .cf p {
          margin: 0;
        }

        .cf a {
          color: inherit;
          text-decoration: none;
        }

        .cf button,
        .cf input,
        .cf textarea {
          font: inherit;
        }

        .cf button {
          cursor: pointer;
        }

        .cf a:focus-visible,
        .cf button:focus-visible,
        .cf input:focus-visible,
        .cf textarea:focus-visible {
          outline: 2px solid #92754a;
          outline-offset: 3px;
        }

        .cf-header {
          background: #18211c;
          color: #e7dfd0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding: 8px max(24px, calc((100% - 1160px)/2));
        }

        .cf-logo {
          width: 108px;
          height: 72px;
          object-fit: contain;
          filter: drop-shadow(1px 2px 2px #0008);
        }

        .cf-lang {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .cf-lang button {
          background: none;
          border: 0;
          color: #e7dfd0;
          padding: 8px;
        }

        .cf-lang button[aria-pressed=true] {
          color: #fbe5bf;
          font-weight: 700;
        }

        .cf-shell {
          max-width: 1160px;
          margin: auto;
          padding: 43px 24px 70px;
        }

        .cf-heading {
          text-align: center;
          margin-bottom: 26px;
        }

        .cf-heading p {
          letter-spacing: 3px;
          color: #80653d;
          font-size: 12px;
        }

        .cf-heading h1 {
          font-size: clamp(34px, 5vw, 56px);
          margin-top: 10px;
        }

        .cf-gold-line {
          height: 1px;
          width: 62px;
          background: #b69a6a;
          margin: 22px auto 0;
        }

        .cf-steps {
          display: flex;
          justify-content: center;
          gap: 28px;
          flex-wrap: wrap;
          margin-bottom: 24px;
        }

        .cf-step {
          display: flex;
          gap: 8px;
          align-items: center;
          color: #716b60;
          font-size: 13px;
        }

        .cf-step span {
          display: grid;
          place-items: center;
          width: 30px;
          height: 30px;
          border: 1px solid #b69a6a;
          border-radius: 50%;
        }

        .cf-step.cf-current {
          color: #18211c;
          font-weight: 700;
        }

        .cf-current span {
          background: #18211c;
          color: #fffdfa;
          border-color: #18211c;
        }

        .cf-demo {
          background: #eee7d8;
          border-left: 3px solid #b69a6a;
          padding: 13px 18px;
          font-size: 13px;
          color: #65553e;
          margin-bottom: 24px !important;
        }

        .cf-layout {
          display: grid;
          grid-template-columns:
            minmax(0, 1.65fr)
            minmax(0, 1fr);
          gap: 24px;
          align-items: start;
        }

        .cf-card {
          min-width: 0;
          background: #fffdfa;
          border: 1px solid #ddd6c9;
          border-radius: 12px;
          padding: 26px;
          box-shadow: 0 4px 18px #18211c06;
        }

        .cf-card[hidden] {
          display: none;
        }

        .cf-card h2 {
          margin-bottom: 20px;
        }

        .cf-field {
          display: flex;
          flex-direction: column;
          gap: 7px;
          margin: 0 0 18px;
          font-size: 14px;
          font-weight: 600;
        }

        .cf-field input,
        .cf-field textarea {
          display: block;
          width: 100%;
          min-width: 0;
          border: 1px solid #c9c2b5;
          border-radius: 7px;
          background: #fffdfa;
          color: #18211c;
          padding: 12px;
          font-weight: 400;
        }

        .cf-field textarea {
          resize: vertical;
        }

        .cf-fields {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .cf-check {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 14px;
          margin: 14px 0;
        }

        .cf-check input {
          flex-shrink: 0;
          width: 18px;
          height: 18px;
          margin: 2px 0 0;
          accent-color: #18211c;
        }

        .cf-invoice {
          padding: 16px;
          background: #f8f5ef;
          border-radius: 8px;
          border: 1px solid #ddd6c9;
        }

        .cf-invoice .cf-field:last-child {
          margin-bottom: 0;
        }

        .cf-terms {
          padding-top: 18px;
          border-top: 1px solid #e1dbd1;
        }

        .cf-summary {
          position: sticky;
          top: 24px;
        }

        .cf-photo {
          display: block;
          width: 100%;
          height: 160px;
          object-fit: cover;
          border-radius: 8px;
          margin-bottom: 18px;
        }

        .cf-line {
          display: flex;
          justify-content: space-between;
          gap: 14px;
          margin: 13px 0;
          font-size: 14px;
        }

        .cf-line span {
          color: #716b60;
        }

        .cf-line strong {
          text-align: right;
          overflow-wrap: anywhere;
        }

        .cf-rule {
          height: 1px;
          background: #e1dbd1;
          margin: 18px 0;
        }

        .cf-guarantee {
          background: #f8f5ef;
          border: 1px solid #b69a6a;
          border-radius: 7px;
          padding: 12px;
          margin: 18px 0;
          font-size: 13px;
        }

        .cf-guarantee p {
          color: #716b60;
          margin-top: 5px;
        }

        .cf-total {
          font-size: 20px;
        }

        .cf .cf-button {
          display: block;
          width: 100%;
          padding: 14px;
          background: #18211c;
          color: #e7dfd0;
          border: 1px solid #18211c;
          border-radius: 7px;
          font-weight: 700;
          margin-top: 16px;
          text-align: center;
        }

        .cf-button:hover {
          background: #2d3e31;
        }

        .cf-secondary {
          padding: 12px 18px;
          border: 1px solid #18211c;
          border-radius: 7px;
          color: #18211c;
          background: transparent;
          margin-top: 20px;
        }

        .cf-invalid {
          max-width: 650px;
          margin: auto;
          text-align: center;
        }

        .cf-footer {
          text-align: center;
          padding: 24px;
          background: #18211c;
          color: #e7dfd0;
          font-size: 13px;
        }

        @media (max-width: 850px) {
          .cf-layout {
            grid-template-columns: 1fr;
          }

          .cf-summary {
            position: static;
          }

          .cf-shell {
            max-width: 690px;
          }
        }

        @media (max-width: 540px) {
          .cf-shell {
            padding: 28px 14px 40px;
          }

          .cf-header {
            padding: 6px 12px;
            font-size: 12px;
          }

          .cf-logo {
            width: 80px;
            height: 56px;
          }

          .cf-steps {
            gap: 12px;
          }

          .cf-step {
            font-size: 11px;
            gap: 5px;
          }

          .cf-step span {
            width: 24px;
            height: 24px;
          }

          .cf-card {
            padding: 18px;
          }

          .cf-fields {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .cf-photo {
            height: 150px;
          }

          .cf-total {
            font-size: 18px;
          }
        }
      `}</style>
    </main>
  );
}