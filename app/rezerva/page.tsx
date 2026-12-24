"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const DAY = 86400000;

const ROOMS = [1, 2, 3, 4].map((id) => ({
  id,
  capacity: 2,
  price: 350,
}));

const ESTATE_PRICE = 1250;

const MAX_GUESTS = ROOMS.reduce(
  (sum, room) => sum + room.capacity,
  0
);

type Language = "ro" | "en";

function completeRooms(ids: number[], guests: number) {
  const selected = [...ids];

  let capacity = ROOMS.filter((room) =>
    selected.includes(room.id)
  ).reduce((sum, room) => sum + room.capacity, 0);

  for (const room of ROOMS) {
    if (capacity >= guests) break;

    if (!selected.includes(room.id)) {
      selected.push(room.id);
      capacity += room.capacity;
    }
  }

  return selected;
}

const dayNumber = (y: number, m: number, d: number) =>
  Date.UTC(y, m, d) / DAY;

const dateOf = (n: number) => new Date(n * DAY);

const money = (n: number, lang: string) =>
  new Intl.NumberFormat(
    lang === "ro" ? "ro-RO" : "en-GB",
    {
      style: "currency",
      currency: "RON",
      maximumFractionDigits: 0,
    }
  ).format(n);

const copy = {
  ro: {
    back: "Înapoi la site",
    title: "Rezervă-ți sejurul",
    location: "Bocicoiel · Maramureș",
    demo: "Versiune demonstrativă. Tarifele, capacitățile și disponibilitatea sunt exemple, nu oferte reale.",
    dates: "Alege perioada",
    arrival: "Check-in",
    departure: "Check-out",
    select: "Alege data",
    prev: "Luna precedentă",
    next: "Luna următoare",
    available: "Disponibil",
    busy: "Ocupat",
    chosen: "Selectat",
    clear: "Șterge perioada",
    guests: "Cine vine?",
    adults: "Adulți",
    children: "Copii",
    accommodation: "Alege cazarea",
    individual: "Camere individuale",
    estate: "Întregul domeniu",
    room: "Camera",
    person: "persoane",
    night: "noapte",
    nights: "nopți",
    summary: "Sejurul tău",
    price: "Tarif pe noapte",
    total: "Total estimat",
    guarantee: "Garanție",
    guaranteeInfo: "Informații despre garanție",

    guaranteeText:
      "Pentru a asigura tuturor oaspeților un sejur în condiții de siguranță, confort și respect reciproc, Domeniul Gruiu Lupului percepe o garanție rambursabilă, destinată protejării spațiilor, dotărilor și bunurilor sale.\n\nGaranția se restituie integral la plecare, după verificarea stării spațiilor utilizate, în absența eventualelor deteriorări.\n\nAceasta nu reprezintă un cost suplimentar al cazării, ci o măsură de responsabilitate și respect față de locul pe care vi-l punem la dispoziție.",

    choose: "Alege perioada și cazarea",
    capacity: "Selectează suficiente camere pentru toți oaspeții.",
    review: "Continuă rezervarea",
    dateRequired: "Alege perioada de cazare",
    seats: "Locuri selectate",
    addRooms: "Adaugă camerele necesare",
    extraRoom: "cameră suplimentară",
    extraRooms: "camere suplimentare",
    reviewed: "Simulare finalizată. Nu a fost efectuată nicio rezervare.",
    days: ["Lu", "Ma", "Mi", "Jo", "Vi", "Sâ", "Du"],
    exclusive: "Toate cele patru camere, doar pentru tine și invitații tăi.",
    selected: "Selectată",
    add: "Selectează",
    none: "Nicio cameră selectată",
    chooseEnd: "Selectează ziua plecării. Perioada nu poate include nopți ocupate.",
  },

  en: {
    back: "Back to website",
    title: "Book your stay",
    location: "Bocicoiel · Maramureș",
    demo: "Demo version. Prices, capacities and availability are illustrative, not actual offers.",
    dates: "Choose your dates",
    arrival: "Check-in",
    departure: "Check-out",
    select: "Choose a date",
    prev: "Previous month",
    next: "Next month",
    available: "Available",
    busy: "Unavailable",
    chosen: "Selected",
    clear: "Clear dates",
    guests: "Who is coming?",
    adults: "Adults",
    children: "Children",
    accommodation: "Choose accommodation",
    individual: "Individual rooms",
    estate: "Entire estate",
    room: "Room",
    person: "guests",
    night: "night",
    nights: "nights",
    summary: "Your stay",
    price: "Nightly rate",
    total: "Estimated total",
    guarantee: "Security deposit",
    guaranteeInfo: "Security deposit information",

    guaranteeText:
      "To ensure a safe, comfortable and respectful stay for all our guests, Domeniul Gruiu Lupului requires a refundable security deposit intended to protect the property's premises, facilities and belongings.\n\nThe deposit is refunded in full upon departure, following an inspection of the accommodation, provided no damage has occurred.\n\nIt is not an additional accommodation charge, but a measure of shared responsibility and respect for the property entrusted to you.",

    choose: "Choose dates and accommodation",
    capacity: "Select enough rooms for all guests.",
    review: "Continue booking",
    dateRequired: "Select your stay dates",
    seats: "Selected beds",
    addRooms: "Add the required rooms",
    extraRoom: "additional room",
    extraRooms: "additional rooms",
    reviewed: "Demo completed. No reservation has been made.",
    days: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
    exclusive: "All four rooms, exclusively for you and your guests.",
    selected: "Selected",
    add: "Select",
    none: "No room selected",
    chooseEnd: "Select your departure date. Your stay cannot include unavailable nights.",
  },
};

export default function BookingPage() {
  const [language, setLanguage] = useState<Language>("ro");

  const [today, setToday] = useState<number | null>(null);
  const [offset, setOffset] = useState(0);

  const [start, setStart] = useState<number | null>(null);
  const [end, setEnd] = useState<number | null>(null);

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const [mode, setMode] =
    useState<"rooms" | "estate">("rooms");

  const [rooms, setRooms] = useState<number[]>([1]);

  const [reviewed, setReviewed] = useState(false);

  const [showGuarantee, setShowGuarantee] = useState(false);
  const [hoverGuarantee, setHoverGuarantee] = useState(false);

  const guaranteeOpen = showGuarantee || hoverGuarantee;

  const t = copy[language];
  const locale = language === "ro" ? "ro-RO" : "en-GB";

  useEffect(() => {
    const restoreParams = new URLSearchParams(window.location.search);

    if (restoreParams.get("restore") === "1") {
      const a = Number(restoreParams.get("start"));
      const b = Number(restoreParams.get("end"));
      const adultCount = Number(restoreParams.get("adults"));
      const childCount = Number(restoreParams.get("children"));
      const restoredMode = restoreParams.get("mode");

      const restoredRooms = [...new Set(
        (restoreParams.get("rooms") || "")
          .split(",")
          .filter(Boolean)
          .map(Number)
      )];

      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Europe/Bucharest",
        year: "numeric",
        month: "numeric",
        day: "numeric"
      }).formatToParts(new Date());

      const part = (key: string) =>
        Number(parts.find(p => p.type === key)?.value);

      const currentDay = Date.UTC(
        part("year"),
        part("month") - 1,
        part("day")
      ) / DAY;

      if (
        [a, b, adultCount, childCount].every(Number.isSafeInteger) &&
        a >= currentDay &&
        b > a &&
        b - a <= 365 &&
        b <= currentDay + 430 &&
        adultCount >= 1 &&
        childCount >= 0 &&
        adultCount + childCount <= MAX_GUESTS &&
        (restoredMode === "rooms" || restoredMode === "estate") &&
        restoredRooms.every(id => [1, 2, 3, 4].includes(id)) &&
        (restoredMode === "estate" || restoredRooms.length * 2 >= adultCount + childCount) &&
        ![currentDay + 8, currentDay + 9, currentDay + 21].some(n => n >= a && n < b)
      ) {
        setStart(a);
        setEnd(b);
        setAdults(adultCount);
        setChildren(childCount);
        setMode(restoredMode);
        setRooms(restoredRooms);

        const firstMonth = new Date(a * DAY);
        const currentMonth = new Date(currentDay * DAY);

        setOffset(Math.max(0, Math.min(12,
          (firstMonth.getUTCFullYear() - currentMonth.getUTCFullYear()) * 12 +
          firstMonth.getUTCMonth() - currentMonth.getUTCMonth()
        )));
      }
    }

    const requestedRoom = Number(
      new URLSearchParams(window.location.search).get("room")
    );

    if (ROOMS.some((room) => room.id === requestedRoom)) {
      setRooms([requestedRoom]);
    }

    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Bucharest",
      year: "numeric",
      month: "numeric",
      day: "numeric",
    }).formatToParts(new Date());

    const get = (key: string) =>
      Number(parts.find((p) => p.type === key)?.value);

    setToday(
      dayNumber(
        get("year"),
        get("month") - 1,
        get("day")
      )
    );

    const params = new URLSearchParams(window.location.search);

    if (params.get("lang") === "en") {
      setLanguage("en");
    }
  }, []);

  const blocked = (n: number) =>
    today !== null &&
    [today + 8, today + 9, today + 21].includes(n);

  function validRange(a: number, b: number) {
    if (b <= a || b - a > 365) return false;

    for (let n = a; n < b; n++) {
      if (blocked(n)) return false;
    }

    return true;
  }

  function pick(n: number) {
    setReviewed(false);

    if (start !== null && end === null && n > start) {
      if (validRange(start, n)) {
        setEnd(n);
      }
    } else if (!blocked(n)) {
      setStart(n);
      setEnd(null);
    }
  }

  function dateLabel(n: number | null) {
    if (n === null) return t.select;

    return dateOf(n).toLocaleDateString(locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
  }

  function calendar(extra: number) {
    if (today === null) return null;

    const base = dateOf(today);

    const first = dayNumber(
      base.getUTCFullYear(),
      base.getUTCMonth() + offset + extra,
      1
    );

    const firstDate = dateOf(first);

    const count =
      dayNumber(
        firstDate.getUTCFullYear(),
        firstDate.getUTCMonth() + 1,
        1
      ) - first;

    const pad = (firstDate.getUTCDay() + 6) % 7;

    return (
      <div className={`bk-month ${extra ? "bk-second" : ""}`}>
        <h3>
          {firstDate.toLocaleDateString(locale, {
            month: "long",
            year: "numeric",
            timeZone: "UTC",
          })}
        </h3>

        <div className="bk-days">
          {t.days.map((d) => (
            <span className="bk-weekday" key={d}>
              {d}
            </span>
          ))}

          {Array.from({ length: pad }, (_, i) => (
            <span key={`pad-${i}`} />
          ))}

          {Array.from({ length: count }, (_, i) => {
            const n = first + i;

            const pickingEnd =
              start !== null && end === null && n > start;

            const disabled =
              n < today ||
              (pickingEnd
                ? !validRange(start!, n)
                : blocked(n));

            const edge = n === start || n === end;

            const inside =
              start !== null &&
              end !== null &&
              n > start &&
              n < end;

            return (
              <button
                key={n}
                type="button"
                disabled={disabled}
                onClick={() => pick(n)}
                aria-label={dateLabel(n)}
                aria-pressed={edge || inside}
                className={`bk-day
                  ${blocked(n) ? "bk-busy" : ""}
                  ${inside ? "bk-inside" : ""}
                  ${edge ? "bk-edge" : ""}
                `}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const nights =
    start !== null && end !== null ? end - start : 0;

  const guests = adults + children;

  const capacity =
    mode === "estate"
      ? MAX_GUESTS
      : ROOMS.filter((r) =>
          rooms.includes(r.id)
        ).reduce((sum, r) => sum + r.capacity, 0);

  const suggested = completeRooms(rooms, guests);

  const missing =
    mode === "rooms" ? suggested.length - rooms.length : 0;

  const needsRooms =
    mode === "rooms" && capacity < guests && missing > 0;

  const rate =
    mode === "estate"
      ? ESTATE_PRICE
      : ROOMS.filter((r) =>
          rooms.includes(r.id)
        ).reduce((sum, r) => sum + r.price, 0);

  const ready =
    nights > 0 &&
    rate > 0 &&
    guests <= capacity;

  function bookingAction() {
    if (needsRooms) {
      setRooms(suggested);
      setReviewed(false);
    } else if (ready) {
  const checkout = new URLSearchParams({
    lang: language,
    start: String(start),
    end: String(end),
    adults: String(adults),
    children: String(children),
    mode,
    rooms: rooms.join(","),
  });

  window.location.assign(
    "/rezerva/finalizare?" + checkout.toString()
  );
}
  }

  return (
    <main className="bk-page" lang={language}>
      <style>{`
        .bk-page,
        .bk-page * {
          box-sizing: border-box;
        }

        .bk-page {
          min-height: 100svh;
          background: #f8f5ef;
          color: #18211c;
          font-family: Arial, sans-serif;
          font-size: 15px;
          line-height: 1.5;
        }

        .bk-page h1,
        .bk-page h2,
        .bk-page h3 {
          margin: 0;
          color: inherit;
          font-family: var(--font-heading), Georgia, serif;
          font-weight: 500;
          line-height: 1.18;
        }

        .bk-page p {
          margin: 0;
        }

        .bk-page button {
          font: inherit;
          cursor: pointer;
        }

        .bk-page button:disabled {
          cursor: not-allowed;
        }

        .bk-page button:focus-visible,
        .bk-page a:focus-visible {
          outline: 2px solid #92754a;
          outline-offset: 3px;
        }

        /* HEADER */

        .bk-header {
          background: #18211c;
          color: #e7dfd0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px max(24px, calc((100% - 1160px) / 2));
          gap: 16px;
        }

        .bk-header a {
          color: inherit;
          text-decoration: none;
        }

        .bk-logo {
          width: 112px;
          height: 76px;
          object-fit: contain;
          filter: drop-shadow(1px 2px 2px #0008);
        }

        .bk-links {
          display: flex;
          align-items: center;
          gap: 22px;
        }

        .bk-lang {
          display: flex;
          gap: 4px;
          align-items: center;
        }

        .bk-lang button {
          background: none;
          border: 0;
          color: #e7dfd0;
          padding: 8px;
          font-size: 13px;
        }

        .bk-lang button[aria-pressed=true] {
          color: #fbe5bf;
          font-weight: bold;
        }

        /* STRUCTURA PAGINII */

        .bk-shell {
          max-width: 1160px;
          margin: auto;
          padding: 43px 24px 80px;
        }

        .bk-heading {
          text-align: center;
          margin: 0 0 30px;
        }

        .bk-heading p {
          color: #80653d;
          letter-spacing: 2px;
          font-size: 12px;
          text-transform: uppercase;
        }

        .bk-heading h1 {
          font-size: clamp(34px, 5vw, 56px);
          margin-top: 8px;
        }

        .bk-demo {
          margin: 0 0 24px;
          padding: 13px 18px;
          background: #eee7d8;
          border-left: 3px solid #b69a6a;
          color: #65553e;
          font-size: 13px;
        }

        .bk-layout {
          display: grid;
          grid-template-columns:
            minmax(0, 1.8fr)
            minmax(0, 1fr);
          gap: 24px;
          align-items: start;
        }

        .bk-card {
          background: #fffdfa;
          border: 1px solid #ddd6c9;
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 20px;
          box-shadow: 0 4px 18px #18211c06;
          min-width: 0;
        }

        .bk-card h2 {
          font-size: 26px;
          margin-bottom: 21px;
        }

        /* CALENDAR */

        .bk-date-fields {
          display: grid;
          grid-template-columns: 1fr 1fr;
          border: 1px solid #ddd6c9;
          border-radius: 8px;
          overflow: hidden;
        }

        .bk-date-fields > div {
          padding: 12px 15px;
          min-width: 0;
        }

        .bk-date-fields > div + div {
          border-left: 1px solid #ddd6c9;
        }

        .bk-label {
          display: block;
          color: #716b60;
          font-size: 12px;
          margin-bottom: 3px;
        }

        .bk-date-fields strong {
          font-size: 14px;
        }

        .bk-month-nav {
          display: flex;
          justify-content: space-between;
          margin: 18px 0 6px;
        }

        .bk-month-nav button,
        .bk-count button {
          width: 38px;
          height: 38px;
          border: 1px solid #c9c2b5;
          border-radius: 50%;
          background: transparent;
          color: #18211c;
          font-size: 21px;
          line-height: 1;
        }

        .bk-month-nav button:disabled,
        .bk-count button:disabled {
          opacity: .35;
        }

        .bk-calendar {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }

        .bk-month h3 {
          text-align: center;
          text-transform: capitalize;
          font-size: 19px;
          margin: 6px 0 16px;
        }

        .bk-days {
          display: grid;
          grid-template-columns: repeat(7, minmax(0, 1fr));
          gap: 2px;
          text-align: center;
        }

        .bk-weekday {
          font-size: 11px;
          color: #777165;
          padding: 5px 0;
        }

        .bk-day {
          aspect-ratio: 1;
          border: 1px solid transparent;
          background: transparent;
          color: #18211c;
          border-radius: 6px;
          padding: 0;
          min-width: 0;
          font-size: 13px !important;
        }

        .bk-day:not(:disabled):hover {
          border-color: #b69a6a;
        }

        .bk-day:disabled {
          color: #aaa59b;
        }

        .bk-day.bk-busy {
          background: #ebe7df;
          text-decoration: line-through;
          color: #807c73;
        }

        .bk-day.bk-inside {
          background: #e5ddcb;
        }

        .bk-day.bk-edge {
          background: #18211c;
          color: white;
          text-decoration: none;
        }

        .bk-legend {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          font-size: 11px;
          color: #716b60;
          margin-top: 20px;
          align-items: center;
        }

        .bk-legend span {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .bk-dot {
          display: inline-block;
          width: 12px;
          height: 12px;
          border-radius: 3px;
          border: 1px solid #c9c2b5;
        }

        .bk-dot.busy {
          background: #ebe7df;
        }

        .bk-dot.chosen {
          background: #18211c;
          border-color: #18211c;
        }

        .bk-reset {
          margin-left: auto;
          background: none;
          border: 0;
          color: #80653d;
          text-decoration: underline;
          padding: 4px;
        }

        .bk-hint {
          margin-top: 12px !important;
          font-size: 12px;
          color: #716b60;
        }

        /* OASPETI */

        .bk-guest-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 11px 0;
          gap: 12px;
        }

        .bk-guest-row + .bk-guest-row {
          border-top: 1px solid #e8e2d8;
        }

        .bk-count {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .bk-count strong {
          width: 20px;
          text-align: center;
        }

        /* CAMERE */

        .bk-mode {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          margin-bottom: 18px;
        }

        .bk-mode button {
          border: 1px solid #c9c2b5;
          background: transparent;
          border-radius: 7px;
          padding: 11px;
          color: #18211c;
          font-weight: 600;
        }

        .bk-mode button[aria-pressed=true] {
          background: #18211c;
          color: #e7dfd0;
          border-color: #18211c;
        }

        .bk-rooms {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .bk-room {
          border: 1px solid #ddd6c9;
          border-radius: 9px;
          overflow: hidden;
          background: #fffdfa;
          color: #18211c;
          text-align: left;
          padding: 0 !important;
          min-width: 0;
        }

        .bk-room[aria-pressed=true] {
          border: 2px solid #92754a;
        }

        .bk-photo {
          display: block;
          width: 100%;
          height: auto;
          aspect-ratio: 1.65;
          object-fit: cover;
        }

        .bk-room-info {
          display: block;
          padding: 12px;
        }

        .bk-room-info strong {
          display: block;
          font-family: Georgia, serif;
          font-size: 20px;
        }

        .bk-room-info small {
          display: block;
          color: #716b60;
        }

        .bk-room-info b {
          display: block;
          margin: 8px 0;
          font-size: 13px;
        }

        .bk-room-action {
          display: block;
          text-align: center;
          background: #f1ece2;
          padding: 7px;
          border-radius: 5px;
          font-size: 12px;
        }

        .bk-room[aria-pressed=true] .bk-room-action {
          background: #18211c;
          color: #e7dfd0;
        }

        .bk-estate {
          border: 1px solid #b69a6a;
          border-radius: 9px;
          overflow: hidden;
        }

        .bk-estate div {
          padding: 15px;
        }

        .bk-estate p {
          color: #716b60;
          margin: 5px 0 12px;
        }

        /* REZUMATUL REZERVARII */

        .bk-summary {
          position: sticky;
          top: 24px;
        }

        .bk-summary h2 {
          margin-bottom: 20px;
        }

        .bk-summary-image {
          width: 100%;
          height: 145px;
          object-fit: cover;
          border-radius: 8px;
          display: block;
          margin-bottom: 18px;
        }

        .bk-line {
          display: flex;
          justify-content: space-between;
          gap: 14px;
          margin: 13px 0;
          font-size: 14px;
        }

        .bk-line span:first-child {
          color: #716b60;
        }

        .bk-line strong {
          text-align: right;
          overflow-wrap: anywhere;
        }

        .bk-rule {
          height: 1px;
          background: #e1dbd1;
          margin: 18px 0;
        }

        .bk-total {
          font-size: 19px;
        }

        /* GARANTIE */

        .bk-guarantee {
          margin: 18px 0;
        }

        .bk-guarantee-button {
          position: relative;
          display: block;
          width: 100%;
          text-align: left;
          padding: 15px 44px 15px 15px;
          border: 1px solid #b69a6a;
          border-radius: 7px;
          background: #f8f5ef;
          color: #18211c;
          font-weight: 600;
        }

        .bk-guarantee-button[data-open=true] {
          background: #eee7d8;
          border-color: #92754a;
        }

        .bk-page .bk-info {
          padding: 0;
          position: absolute;
          top: 8px;
          right: 9px;
          display: grid;
          place-items: center;
          width: 22px;
          height: 22px;
          border: 1px solid #b4232d;
          background: #b4232d;
          border-radius: 50%;
          font-family: Georgia, serif;
          font-size: 15px;
          font-style: italic;
          line-height: 1;
          color: #ffffff;
        }

        .bk-page .bk-info::after {
          content: "";
          position: absolute;
          inset: -7px;
        }

        .bk-guarantee-details {
          white-space: pre-line;
          margin-top: 8px;
          padding: 12px 14px;
          background: #f1ece2;
          border-left: 2px solid #b69a6a;
          color: #65553e;
          font-size: 13px;
          border-radius: 0 6px 6px 0;
        }

        /* BUTON REZERVARE */

        .bk-cta {
          width: 100%;
          padding: 14px;
          background: #18211c;
          color: #f8f5ef;
          border: 1px solid #18211c;
          border-radius: 7px;
          font-weight: bold;
          margin-top: 12px;
        }

        .bk-cta:not(:disabled):hover {
          background: #2d3e31;
        }

        .bk-capacity {
          padding: 10px 12px;
          border: 1px solid #d8c6a5;
          background: #f1ece2;
          border-radius: 6px;
          margin: 12px 0;
          font-size: 13px;
          color: #65553e;
        }

        .bk-cta:disabled {
          background: #c9c4b8;
          border-color: #c9c4b8;
          color: #625e54;
        }

        .bk-review {
          background: #e9eee6;
          padding: 13px;
          border-radius: 6px;
          color: #28432e;
          margin-top: 14px !important;
          font-size: 13px;
        }

        .bk-footer {
          text-align: center;
          color: #716b60;
          font-size: 12px;
          padding: 16px;
        }

        .bk-page button,
        .bk-page a {
          -webkit-tap-highlight-color: transparent;
        }

        /* TABLETA */

        @media (max-width: 850px) {
          .bk-layout {
            grid-template-columns: 1fr;
          }

          .bk-summary {
            position: static;
          }

          .bk-shell {
            max-width: 690px;
          }

          .bk-summary-image {
            height: 180px;
          }
        }

        /* TELEFON */

        @media (max-width: 540px) {
          .bk-shell {
            padding: 28px 14px 40px;
          }

          .bk-header {
            padding: 5px 14px;
          }

          .bk-logo {
            width: 90px;
            height: 64px;
          }

          .bk-links {
            gap: 10px;
            font-size: 12px;
          }

          .bk-card {
            padding: 17px;
            margin-bottom: 14px;
          }

          .bk-calendar {
            grid-template-columns: 1fr;
          }

          .bk-second {
            display: none;
          }

          .bk-day {
            aspect-ratio: auto;
            min-height: 43px;
            font-size: 14px !important;
          }

          .bk-month h3 {
            font-size: 21px;
          }

          .bk-heading {
            margin-bottom: 22px;
          }

          .bk-room-info {
            padding: 10px;
          }

          .bk-room-info strong {
            font-size: 18px;
          }

          .bk-summary-image {
            height: 150px;
          }

          .bk-mode button {
            font-size: 13px;
          }

          .bk-reset {
            margin-left: 0;
          }

          .bk-card h2 {
            font-size: 24px;
          }
        }
      `}</style>

      {/* HEADER */}

      <header className="bk-header">
        <Link
          href="/"
          aria-label="Domeniul Gruiu Lupului"
        >
          <Image
            src="/logo/logo.png"
            alt="Domeniul Gruiu Lupului"
            width={112}
            height={76}
            className="bk-logo"
            priority
          />
        </Link>

        <div className="bk-links">
          <Link href="/">
            ← {t.back}
          </Link>

          <div className="bk-lang">
            <button
              type="button"
              onClick={() => setLanguage("ro")}
              aria-pressed={language === "ro"}
            >
              RO
            </button>

            <span>/</span>

            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <div className="bk-shell">

        <div className="bk-heading">
          <p>{t.location}</p>
          <h1>{t.title}</h1>
        </div>

        <div className="bk-demo">
          {t.demo}
        </div>

        <div className="bk-layout">

          {/* COLOANA STANGA */}

          <div>

            {/* CALENDAR */}

            <section className="bk-card">
              <h2>{t.dates}</h2>

              <div className="bk-date-fields">
                <div>
                  <span className="bk-label">
                    {t.arrival}
                  </span>
                  <strong>{dateLabel(start)}</strong>
                </div>

                <div>
                  <span className="bk-label">
                    {t.departure}
                  </span>
                  <strong>{dateLabel(end)}</strong>
                </div>
              </div>

              <div className="bk-month-nav">
                <button
                  type="button"
                  aria-label={t.prev}
                  disabled={offset === 0}
                  onClick={() =>
                    setOffset((v) => v - 1)
                  }
                >
                  ‹
                </button>

                <button
                  type="button"
                  aria-label={t.next}
                  disabled={offset >= 12}
                  onClick={() =>
                    setOffset((v) => v + 1)
                  }
                >
                  ›
                </button>
              </div>

              <div className="bk-calendar">
                {calendar(0)}
                {calendar(1)}
              </div>

              <div className="bk-legend">
                <span>
                  <i className="bk-dot" />
                  {t.available}
                </span>

                <span>
                  <i className="bk-dot busy" />
                  {t.busy}
                </span>

                <span>
                  <i className="bk-dot chosen" />
                  {t.chosen}
                </span>

                <button
                  className="bk-reset"
                  type="button"
                  onClick={() => {
                    setStart(null);
                    setEnd(null);
                    setReviewed(false);
                  }}
                >
                  {t.clear}
                </button>
              </div>

              {start !== null && end === null && (
                <p className="bk-hint">
                  {t.chooseEnd}
                </p>
              )}
            </section>

            {/* NUMAR PERSOANE */}

            <section className="bk-card">
              <h2>{t.guests}</h2>

              {[
                {
                  label: t.adults,
                  value: adults,
                  min: 1,
                  set: setAdults,
                },
                {
                  label: t.children,
                  value: children,
                  min: 0,
                  set: setChildren,
                },
              ].map((g) => (
                <div
                  className="bk-guest-row"
                  key={g.label}
                >
                  <strong>{g.label}</strong>

                  <div className="bk-count">
                    <button
                      type="button"
                      aria-label={`− ${g.label}`}
                      disabled={g.value <= g.min}
                      onClick={() => {
                        g.set(g.value - 1);
                        setReviewed(false);
                      }}
                    >
                      −
                    </button>

                    <strong>{g.value}</strong>

                    <button
                      type="button"
                      aria-label={`+ ${g.label}`}
                      disabled={
                        adults + children >= MAX_GUESTS
                      }
                      onClick={() => {
                        g.set(g.value + 1);
                        setReviewed(false);
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </section>

            {/* ALEGERE CAZARE */}

            <section className="bk-card">
              <h2>{t.accommodation}</h2>

              <div className="bk-mode">
                <button
                  type="button"
                  aria-pressed={mode === "rooms"}
                  onClick={() => {
                    setMode("rooms");
                    setReviewed(false);
                  }}
                >
                  {t.individual}
                </button>

                <button
                  type="button"
                  aria-pressed={mode === "estate"}
                  onClick={() => {
                    setMode("estate");
                    setReviewed(false);
                  }}
                >
                  {t.estate}
                </button>
              </div>

              {mode === "rooms" ? (
                <div className="bk-rooms">
                  {ROOMS.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      className="bk-room"
                      aria-pressed={rooms.includes(r.id)}
                      onClick={() => {
                        setRooms((v) =>
                          v.includes(r.id)
                            ? v.filter((id) => id !== r.id)
                            : [...v, r.id]
                        );
                        setReviewed(false);
                      }}
                    >
                      <Image
                        src={`/images/camere/camera (${r.id}).webp`}
                        alt={`${t.room} ${r.id}`}
                        width={360}
                        height={220}
                        className="bk-photo"
                      />

                      <span className="bk-room-info">
                        <strong>
                          {t.room} {r.id}
                        </strong>

                        <small>
                          {r.capacity} {t.person}
                        </small>

                        <b>
                          {money(r.price, language)}
                          {" / "}
                          {t.night}
                        </b>

                        <span className="bk-room-action">
                          {rooms.includes(r.id)
                            ? `✓ ${t.selected}`
                            : t.add}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="bk-estate">
                  <Image
                    src="/images/exterior/maramures.png"
                    alt="Domeniul Gruiu Lupului"
                    width={640}
                    height={360}
                    className="bk-photo"
                  />

                  <div>
                    <h3>{t.estate}</h3>
                    <p>{t.exclusive}</p>

                    <strong>
                      {money(ESTATE_PRICE, language)}
                      {" / "}
                      {t.night}
                    </strong>
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* COLOANA DREAPTA */}

          <aside className="bk-card bk-summary">
            <h2>{t.summary}</h2>

            <Image
              src="/images/exterior/maramures.png"
              alt="Maramureș"
              width={460}
              height={240}
              className="bk-summary-image"
            />

            <div className="bk-line">
              <span>{t.arrival}</span>
              <strong>{dateLabel(start)}</strong>
            </div>

            <div className="bk-line">
              <span>{t.departure}</span>
              <strong>{dateLabel(end)}</strong>
            </div>

            <div className="bk-line">
              <span>{t.guests}</span>
              <strong>
                {adults + children} {t.person}
              </strong>
            </div>

            <div className="bk-line">
              <span>{t.accommodation}</span>

              <strong>
                {mode === "estate"
                  ? t.estate
                  : rooms.length
                    ? rooms
                        .slice()
                        .sort()
                        .map((n) => `${t.room} ${n}`)
                        .join(", ")
                    : t.none}
              </strong>
            </div>

            <div className="bk-line">
              <span>{t.seats}</span>
              <strong>
                {capacity} / {guests}
              </strong>
            </div>

            {needsRooms && (
              <div className="bk-capacity" role="status">
                {t.capacity}
                {" ("}
                {missing}{" "}
                {missing === 1
                  ? t.extraRoom
                  : t.extraRooms}
                {")"}
              </div>
            )}

            <div className="bk-rule" />

            <div className="bk-line">
              <span>{t.price}</span>
              <strong>{money(rate, language)}</strong>
            </div>

            <div className="bk-line">
              <span>
                {nights}{" "}
                {nights === 1 ? t.night : t.nights}
              </span>

              <strong>
                {money(rate * nights, language)}
              </strong>
            </div>

            {/* GARANTIE */}

            <div
              className="bk-guarantee"
              onPointerLeave={() =>
                setHoverGuarantee(false)
              }
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setShowGuarantee(false);
                  setHoverGuarantee(false);
                }
              }}
            >
              <div
                className="bk-guarantee-button"
                data-open={guaranteeOpen}
              >
                {t.guarantee}

                <button
                  type="button"
                  className="bk-info"
                  aria-label={t.guaranteeInfo}
                  aria-expanded={guaranteeOpen}
                  aria-controls="bk-guarantee-details"
                  onPointerEnter={(event) => {
                    if (
                      event.pointerType === "mouse" ||
                      event.pointerType === "pen"
                    ) {
                      setHoverGuarantee(true);
                    }
                  }}
                  onClick={() => {
                    setShowGuarantee(!showGuarantee);
                    setHoverGuarantee(false);
                  }}
                >
                  i
                </button>
              </div>

              <div
                id="bk-guarantee-details"
                className="bk-guarantee-details"
                hidden={!guaranteeOpen}
              >
                {t.guaranteeText}
              </div>
            </div>

            <div className="bk-rule" />

            {/* TOTAL */}

            <div className="bk-line bk-total">
              <span>{t.total}</span>
              <strong>
                {money(rate * nights, language)}
              </strong>
            </div>

            <button
              type="button"
              className="bk-cta"
              disabled={
                nights === 0 ||
                (!ready && !needsRooms)
              }
              onClick={bookingAction}
            >
              {nights === 0
                ? t.dateRequired
                : needsRooms
                  ? `${t.addRooms} (+${missing})`
                  : ready
                    ? t.review
                    : t.choose}
            </button>

            {reviewed && ready && (
              <p className="bk-review" role="status">
                {t.reviewed}
              </p>
            )}
          </aside>
        </div>

        <footer className="bk-footer">
          Domeniul Gruiu Lupului · Bocicoiel, Maramureș
        </footer>
      </div>
    </main>
  );
}